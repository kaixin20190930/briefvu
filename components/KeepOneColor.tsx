"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { clampPixelPoint, mapClientPointToPixel, rgbToHex, type PixelPoint, type RgbColor } from "@/lib/image-color";
import { KEEP_COLOR_LIMITS, keepOneColor, validateKeepColorInput, type KeepColorMode } from "@/lib/keep-one-color";
import { trackToolEvent, trackToolStarted } from "@/lib/tool-events-client";

type Source = { pixels: ImageData; preview: ImageData; name: string; initial: PixelPoint };
export function KeepOneColor() {
  const input = useRef<HTMLInputElement>(null), canvas = useRef<HTMLCanvasElement>(null), revision = useRef(0);
  const [source, setSource] = useState<Source | null>(null), [point, setPoint] = useState<PixelPoint>({ x: 0, y: 0 });
  const [color, setColor] = useState<RgbColor>({ r: 255, g: 0, b: 0 }), [tolerance, setTolerance] = useState(10), [mode, setMode] = useState<KeepColorMode>("transparent");
  const [original, setOriginal] = useState(false), [busy, setBusy] = useState(false), [error, setError] = useState(""), [notice, setNotice] = useState("");
  const hex = rgbToHex(color.r, color.g, color.b);
  useEffect(() => () => { revision.current++; }, []);
  useEffect(() => {
    const target = canvas.current; if (!source || !target) return;
    const ctx = target.getContext("2d"); if (!ctx) return;
    target.width = source.preview.width; target.height = source.preview.height;
    ctx.putImageData(original ? source.preview : new ImageData(keepOneColor(source.preview.data, color, tolerance, mode), source.preview.width, source.preview.height), 0, 0);
  }, [source, color, tolerance, mode, original]);

  function sample(s: Source, next: PixelPoint) {
    const p = clampPixelPoint(next, s.pixels.width, s.pixels.height), i = (p.y * s.pixels.width + p.x) * 4, data = s.pixels.data;
    if (!data[i + 3]) { setNotice("That pixel is fully transparent. Choose a visible pixel in the original image."); return; }
    revision.current++; setPoint(p); setColor({ r: data[i], g: data[i + 1], b: data[i + 2] }); setNotice(""); setError("");
  }
  async function load(file?: File) {
    if (!file) return; const request = ++revision.current;
    setSource(null); setBusy(true); setError(""); setNotice(""); setOriginal(false);
    let bitmap: ImageBitmap | null = null;
    try {
      if (file.size > KEEP_COLOR_LIMITS.bytes) throw new Error("Choose an image no larger than 20 MB.");
      validateKeepColorInput(new Uint8Array(await file.arrayBuffer()));
      bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
      if (request !== revision.current) return;
      const { width, height } = bitmap;
      if (!width || !height || width * height > KEEP_COLOR_LIMITS.pixels || Math.max(width, height) > KEEP_COLOR_LIMITS.edge) throw new Error("Use an image under 20 megapixels and 8,192 px per side.");
      const full = document.createElement("canvas"); full.width = width; full.height = height;
      const ctx = full.getContext("2d", { willReadFrequently: true }); if (!ctx) throw new Error("Canvas is unavailable in this browser.");
      ctx.drawImage(bitmap, 0, 0); const pixels = ctx.getImageData(0, 0, width, height);
      const scale = Math.min(1, 960 / Math.max(width, height)), small = document.createElement("canvas"); small.width = Math.max(1, Math.round(width * scale)); small.height = Math.max(1, Math.round(height * scale));
      const previewCtx = small.getContext("2d"); if (!previewCtx) throw new Error("Preview is unavailable.");
      previewCtx.imageSmoothingEnabled = false; previewCtx.drawImage(full, 0, 0, small.width, small.height);
      const preview = previewCtx.getImageData(0, 0, small.width, small.height); full.width = full.height = 0;
      let i = (Math.floor(height / 2) * width + Math.floor(width / 2)) * 4;
      if (!pixels.data[i + 3]) { i = 0; while (i < pixels.data.length && !pixels.data[i + 3]) i += 4; }
      if (i >= pixels.data.length) throw new Error("This image is fully transparent. There are no visible colors to select.");
      const initial = { x: (i / 4) % width, y: Math.floor(i / 4 / width) };
      const next = { pixels, preview, name: file.name.replace(/\.[^.]+$/, "") || "image", initial };
      setSource(next); setPoint(initial); setColor({ r: pixels.data[i], g: pixels.data[i + 1], b: pixels.data[i + 2] }); setTolerance(10); setMode("transparent");
      trackToolStarted("keep-one-color"); trackToolEvent("keep-one-color", "file_loaded");
    } catch (e) { if (request === revision.current) setError(e instanceof Error && e.name !== "InvalidStateError" ? e.message : "This image could not be decoded. Choose a valid static PNG, JPG, or WebP, or use a smaller image."); }
    finally { bitmap?.close(); if (request === revision.current) { setBusy(false); if (input.current) input.current.value = ""; } }
  }
  function pick(event: PointerEvent<HTMLCanvasElement>) {
    if (!source || busy) return;
    sample(source, mapClientPointToPixel({ x: event.clientX, y: event.clientY }, event.currentTarget.getBoundingClientRect(), source.pixels.width, source.pixels.height));
  }
  function move(event: KeyboardEvent<HTMLCanvasElement>) {
    if (!source || busy || !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return;
    event.preventDefault(); sample(source, { x: point.x + (event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0), y: point.y + (event.key === "ArrowUp" ? -1 : event.key === "ArrowDown" ? 1 : 0) });
  }
  function change() { revision.current++; setError(""); setNotice(""); }
  async function download() {
    if (!source || busy) return; const request = ++revision.current; setBusy(true); setError(""); setNotice("");
    const output = document.createElement("canvas");
    try {
      await new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
      if (request !== revision.current) return;
      output.width = source.pixels.width; output.height = source.pixels.height;
      const ctx = output.getContext("2d"); if (!ctx) throw new Error("The output canvas is unavailable.");
      ctx.putImageData(new ImageData(keepOneColor(source.pixels.data, color, tolerance, mode), output.width, output.height), 0, 0);
      const blob = await new Promise<Blob | null>(resolve => output.toBlob(resolve, "image/png"));
      if (request !== revision.current) return;
      if (!blob || blob.type !== "image/png") throw new Error("PNG export failed. Try a smaller image.");
      const url = URL.createObjectURL(blob), link = document.createElement("a"); link.href = url; link.download = `${source.name}-keep-color-${mode}.png`; link.click(); setTimeout(() => URL.revokeObjectURL(url), 10000);
      setNotice(`Download started: PNG, ${output.width} × ${output.height}px. Check your browser downloads.`); trackToolEvent("keep-one-color", "export_completed");
    } catch (e) { if (request === revision.current) setError(e instanceof Error ? e.message : "Not enough browser memory. Try a smaller image."); }
    finally { output.width = output.height = 0; if (request === revision.current) setBusy(false); }
  }
  return <section className="color-picker-shell keep-color-tool" aria-labelledby="keep-color-title" aria-busy={busy}>
    <div className="generator-heading"><div><span className="section-label">Private color editing</span><h2 id="keep-color-title">Pick a color. Keep it.</h2><p>Choose an image, pick a visible pixel, and adjust the tolerance.</p></div><span className="local-badge">No upload</span></div>
    <input ref={input} className="sr-only" type="file" aria-label="Choose color editing image" accept="image/png,image/jpeg,image/webp" disabled={busy} onChange={e => { const f = e.target.files?.[0]; if (f) void load(f); }}/>
    <div className="palette-dropzone" onDragOver={e => e.preventDefault()} onDrop={e => { e.preventDefault(); if (!busy) void load(e.dataTransfer.files[0]); }}><strong>{busy ? "Processing image…" : source ? "Choose another image" : "Choose or drop an image"}</strong><button className="button-secondary" disabled={busy} type="button" onClick={() => input.current?.click()}>{source ? "Replace image" : "Choose image"}</button><small>Static PNG, JPG, WebP · 20 MB · 20 megapixels · 8,192 px per side</small></div>
    {source && <><fieldset className="workflow-settings" disabled={busy}><legend>Color settings</legend><div className="workflow-controls"><label>Target color (HEX)<input value={hex} readOnly aria-describedby="keep-pick-help"/></label><span className="keep-color-swatch" style={{ backgroundColor: hex }} aria-label={`Selected color ${hex}`}/><label>Tolerance: {tolerance}<input aria-label="Tolerance" type="range" min="0" max="100" value={tolerance} onChange={e => { change(); setTolerance(Number(e.target.value)); }}/></label><label>Other colors<select value={mode} onChange={e => { change(); setMode(e.target.value as KeepColorMode); }}><option value="transparent">Transparent (PNG)</option><option value="grayscale">Grayscale</option></select></label></div><p>0 matches exact decoded RGB; higher values include nearby RGB colors. Every matching area in the image is kept, including similar background colors.</p><div className="text-tool-actions"><label><input type="checkbox" checked={original} onChange={e => setOriginal(e.target.checked)}/> Show original</label><button className="button-secondary" type="button" onClick={() => { sample(source, source.initial); setTolerance(10); setMode("transparent"); setOriginal(false); }}>Reset settings</button></div></fieldset>
    <p id="keep-pick-help">Click or tap the preview to sample the original image, even while viewing the result. Focus the preview and use arrow keys to move one source pixel. Selected: {point.x}, {point.y}. Preview may be reduced; export uses all original pixels.</p>
    <div className="workflow-preview checker-preview"><canvas ref={canvas} className="keep-color-canvas" tabIndex={0} role="img" aria-label="Color selection preview" aria-describedby="keep-pick-help" onPointerDown={pick} onKeyDown={move}/></div>
    <div className="text-tool-actions"><button className="button-primary" disabled={busy} type="button" onClick={() => void download()}>{busy ? "Preparing PNG…" : "Download PNG"}</button><span>PNG · {source.pixels.width} × {source.pixels.height}px · {mode === "transparent" ? "Other colors become transparent" : "Other colors become gray"}</span></div></>}
    {error && <p className="tool-error" role="alert">{error}</p>}<p role="status" aria-live="polite">{notice}</p>
  </section>;
}
