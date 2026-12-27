export const OPENAI_API_BASE = "https://api.openai.com/v1";
export const OPENAI_REALTIME_WS_BASE = "wss://api.openai.com/v1/realtime";

export const OPENAI_PATHS = {
  clientSecrets: "/realtime/client_secrets",
  chatCompletions: "/chat/completions",
  realtimeCalls: "/realtime/calls",
} as const;

export type OpenAIPath = (typeof OPENAI_PATHS)[keyof typeof OPENAI_PATHS];

export function openaiUrl(path: OpenAIPath) {
  return `${OPENAI_API_BASE}${path}`;
}

export function openaiRealtimeWsUrl(model: string) {
  const url = new URL(OPENAI_REALTIME_WS_BASE);
  url.searchParams.set("model", model);
  return url.toString();
}
