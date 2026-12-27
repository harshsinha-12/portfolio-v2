import "server-only";

const WAV_HEADER_BYTES = 44;

export function pcm16MonoToWav(pcm: Uint8Array, sampleRate: number) {
  const samples = pcm.byteLength % 2 === 0 ? pcm : pcm.subarray(0, pcm.byteLength - 1);
  const wav = Buffer.alloc(WAV_HEADER_BYTES + samples.byteLength);

  wav.write("RIFF", 0);
  wav.writeUInt32LE(36 + samples.byteLength, 4);
  wav.write("WAVE", 8);
  wav.write("fmt ", 12);
  wav.writeUInt32LE(16, 16);
  wav.writeUInt16LE(1, 20);
  wav.writeUInt16LE(1, 22);
  wav.writeUInt32LE(sampleRate, 24);
  wav.writeUInt32LE(sampleRate * 2, 28);
  wav.writeUInt16LE(2, 32);
  wav.writeUInt16LE(16, 34);
  wav.write("data", 36);
  wav.writeUInt32LE(samples.byteLength, 40);
  wav.set(samples, WAV_HEADER_BYTES);

  return wav;
}
