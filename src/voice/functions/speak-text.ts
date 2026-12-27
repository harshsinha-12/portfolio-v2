import "server-only";

import {
  buildSpeechResponseCreate,
  buildSpeechSessionUpdate,
  SITE_AGENT,
} from "@/voice/agents/site-agent";
import { getOpenAIApiKey } from "@/voice/functions/openai";
import { pcm16MonoToWav } from "@/voice/functions/pcm-wav";
import { openaiRealtimeWsUrl } from "@/voice/openai";
import type { RealtimeServerEvent } from "@/voice/realtime/events";

const MAX_SPEECH_CHARS = 1200;
const SPEECH_TIMEOUT_MS = 45_000;

type NodeWebSocketConstructor = new (
  url: string,
  options: { headers: Record<string, string> },
) => WebSocket;

function openRealtimeSocket(apiKey: string) {
  const Socket = WebSocket as unknown as NodeWebSocketConstructor;
  return new Socket(openaiRealtimeWsUrl(SITE_AGENT.ttsModel), {
    headers: {
      Authorization: `Bearer ${apiKey}`,
    },
  });
}

function eventFromRaw(raw: string): RealtimeServerEvent | null {
  try {
    return JSON.parse(raw) as RealtimeServerEvent;
  } catch {
    return null;
  }
}

async function eventFromMessage(data: unknown): Promise<RealtimeServerEvent | null> {
  if (typeof data === "string") {
    return eventFromRaw(data);
  }
  if (data instanceof ArrayBuffer) {
    return eventFromRaw(new TextDecoder().decode(data));
  }
  if (ArrayBuffer.isView(data)) {
    return eventFromRaw(new TextDecoder().decode(data));
  }
  if (typeof Blob !== "undefined" && data instanceof Blob) {
    return eventFromRaw(await data.text());
  }
  return null;
}

function concatPcm(chunks: Uint8Array[]) {
  const total = chunks.reduce((sum, chunk) => sum + chunk.byteLength, 0);
  const pcm = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    pcm.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return pcm;
}

async function synthesizeSpeechPcm(text: string) {
  const apiKey = getOpenAIApiKey();
  if (!apiKey) {
    throw new Error("OPENAI_API_KEY is not set");
  }

  const socket = openRealtimeSocket(apiKey);
  const pcmChunks: Uint8Array[] = [];

  try {
    await new Promise<void>((resolve, reject) => {
      let settled = false;
      let sessionConfigured = false;
      let responseRequested = false;
      let sawDone = false;

      const finish = (error?: Error) => {
        if (settled) return;
        settled = true;
        clearTimeout(timeout);
        if (error) reject(error);
        else resolve();
      };

      const timeout = setTimeout(() => {
        finish(new Error("Speech synthesis timed out"));
      }, SPEECH_TIMEOUT_MS);

      const handleEvent = (event: RealtimeServerEvent | null) => {
        if (!event || settled) return;

        if (event.type === "error") {
          finish(new Error(event.error?.message ?? "Realtime speech failed"));
          return;
        }

        if (event.type === "session.created" && !sessionConfigured) {
          sessionConfigured = true;
          socket.send(JSON.stringify(buildSpeechSessionUpdate()));
          return;
        }

        if (event.type === "session.updated" && !responseRequested) {
          responseRequested = true;
          socket.send(JSON.stringify(buildSpeechResponseCreate(text)));
          return;
        }

        if (
          (event.type === "response.output_audio.delta" ||
            event.type === "response.audio.delta") &&
          event.delta
        ) {
          pcmChunks.push(Buffer.from(event.delta, "base64"));
          return;
        }

        if (event.type !== "response.done") return;

        sawDone = true;
        const status = event.response?.status;
        if (status && status !== "completed") {
          finish(new Error(`Speech synthesis ${status}`));
          return;
        }
        finish();
      };

      socket.addEventListener("message", (message) => {
        if (typeof message.data === "string") {
          handleEvent(eventFromRaw(message.data));
          return;
        }
        void eventFromMessage(message.data)
          .then(handleEvent)
          .catch((error: unknown) => {
            finish(error instanceof Error ? error : new Error("Speech synthesis failed"));
          });
      });

      socket.addEventListener("error", () => {
        finish(new Error("Realtime speech connection failed"));
      });

      socket.addEventListener("close", (event) => {
        queueMicrotask(() => {
          if (sawDone) {
            finish();
            return;
          }
          const reason = event.reason?.trim();
          finish(
            new Error(
              reason
                ? `Realtime speech connection closed: ${reason}`
                : "Realtime speech connection closed",
            ),
          );
        });
      });
    });
  } finally {
    if (socket.readyState === WebSocket.OPEN || socket.readyState === WebSocket.CONNECTING) {
      socket.close();
    }
  }

  const pcm = concatPcm(pcmChunks);
  if (pcm.byteLength === 0) {
    throw new Error("Speech synthesis returned no audio");
  }
  return pcm;
}

export async function speakText(text: string) {
  const clipped = text.trim().slice(0, MAX_SPEECH_CHARS);
  if (!clipped) {
    throw new Error("Nothing to speak");
  }

  const pcm = await synthesizeSpeechPcm(clipped);
  const wav = pcm16MonoToWav(pcm, SITE_AGENT.speechSampleRate);
  return wav.buffer.slice(wav.byteOffset, wav.byteOffset + wav.byteLength);
}
