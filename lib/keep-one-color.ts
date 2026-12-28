import type { RgbColor } from "./image-color";
export type KeepColorMode = "transparent" | "grayscale";
export const KEEP_COLOR_LIMITS = { bytes: 20 * 1024 * 1024, pixels: 20_000_000, edge: 8192 };

/** A bounded sRGB distance, independent of opacity. Never changes the source. */
export function keepOneColor(source: Uint8ClampedArray, color: RgbColor, tolerance: number, mode: KeepColorMode) {
  if (source.length % 4 || source.length > KEEP_COLOR_LIMITS.pixels * 4 || !Number.isFinite(tolerance) || tolerance < 0 || tolerance > 100 || ![color.r, color.g, color.b].every(v => Number.isInteger(v) && v >= 0 && v <= 255) || !["transparent", "grayscale"].includes(mode)) throw new Error("Invalid color settings or image size.");
  const result = new Uint8ClampedArray(source), threshold = (tolerance / 100) ** 2 * 3 * 255 ** 2;
  for (let i = 0; i < source.length; i += 4) {
    if (!source[i + 3]) continue;
    const distance = (source[i] - color.r) ** 2 + (source[i + 1] - color.g) ** 2 + (source[i + 2] - color.b) ** 2;
    if (distance <= threshold) continue;
    if (mode === "transparent") result[i + 3] = 0;
    else { const gray = Math.round(.2126 * source[i] + .7152 * source[i + 1] + .0722 * source[i + 2]); result[i] = result[i + 1] = result[i + 2] = gray; }
  }
  return result;
}

/** Reject animated PNG/WebP and MPO before the browser silently decodes one frame. */
export function validateKeepColorInput(bytes: Uint8Array) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const text = (offset: number, length: number) => String.fromCharCode(...bytes.subarray(offset, offset + length));
  const bad = () => { throw new Error("This image is incomplete or damaged. Choose a valid static PNG, JPG, or WebP."); };
  if (bytes.length > KEEP_COLOR_LIMITS.bytes) throw new Error("Choose an image no larger than 20 MB.");
  if (bytes.length >= 8 && text(0, 8) === "\x89PNG\r\n\x1a\n") {
    let offset = 8, ended = false;
    while (offset + 12 <= bytes.length) {
      const length = view.getUint32(offset), type = text(offset + 4, 4);
      if (offset + 12 + length > bytes.length) bad();
      if (["acTL", "fcTL", "fdAT"].includes(type)) throw new Error("Animated PNG is not supported. Export a single static frame first.");
      offset += length + 12;
      if (type === "IEND") { ended = true; break; }
    }
    if (!ended) bad();
    return;
  }
  if (bytes.length >= 12 && text(0, 4) === "RIFF" && text(8, 4) === "WEBP") {
    const end = view.getUint32(4, true) + 8;
    if (end > bytes.length || end < 20) bad();
    let offset = 12;
    while (offset + 8 <= end) {
      const type = text(offset, 4), length = view.getUint32(offset + 4, true);
      if (offset + 8 + length > end) bad();
      if (type === "ANIM" || type === "ANMF" || (type === "VP8X" && length > 0 && (bytes[offset + 8] & 2))) throw new Error("Animated WebP is not supported. Export a single static frame first.");
      offset += 8 + length + (length % 2);
    }
    if (offset !== end) bad();
    return;
  }
  if (bytes.length >= 4 && bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255) {
    let offset = 2;
    while (offset + 4 <= bytes.length && bytes[offset] === 255) {
      while (offset < bytes.length && bytes[offset] === 255) offset++;
      const marker = bytes[offset++];
      if (marker === 218 || marker === 217) return;
      if (marker === 1 || (marker >= 208 && marker <= 215)) continue;
      if (offset + 2 > bytes.length) bad();
      const length = view.getUint16(offset);
      if (length < 2 || offset + length > bytes.length) bad();
      if (marker === 226 && text(offset + 2, 4) === "MPF\0") throw new Error("Multi-picture JPEG is not supported. Export one static image first.");
      offset += length;
    }
    bad();
  }
  throw new Error("Choose a static PNG, JPG, or WebP. Other formats and animations are not supported.");
}
