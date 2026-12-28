import { describe, expect, it } from "vitest";
import { keepOneColor, validateKeepColorInput } from "./keep-one-color";
const red = { r: 255, g: 0, b: 0 };
const source = new Uint8ClampedArray([255,0,0,255, 245,5,0,255, 0,0,255,255, 255,0,0,128, 9,8,7,0]);
function chunk(type: string, data: number[]) { const n=data.length; return [n>>>24,n>>>16&255,n>>>8&255,n&255,...Array.from(type,c=>c.charCodeAt(0)),...data,0,0,0,0]; }
function png(animated=false) { return new Uint8Array([137,80,78,71,13,10,26,10,...chunk('IHDR',Array(13).fill(0)),...(animated?chunk('acTL',[0,0,0,2,0,0,0,0]):[]),...chunk('IEND',[])]); }
describe("keep one color", () => {
  it("keeps exact original RGB/alpha, hides nonmatches, and leaves source unchanged", () => {
    const before = source.slice();
    expect([...keepOneColor(source,red,0,"transparent")]).toEqual([255,0,0,255,245,5,0,0,0,0,255,0,255,0,0,128,9,8,7,0]);
    expect(source).toEqual(before);
  });
  it("widens the selected set with tolerance and includes all visible colors at 100", () => {
    const near=keepOneColor(source,red,3,"transparent");expect(near[7]).toBe(255);expect(near[11]).toBe(0);
    expect(keepOneColor(source,red,100,"transparent")).toEqual(source);
  });
  it("grays only nonmatches while preserving semi-transparent and invisible pixels", () => {
    expect([...keepOneColor(source,red,0,"grayscale")]).toEqual([255,0,0,255,56,56,56,255,18,18,18,255,255,0,0,128,9,8,7,0]);
    expect(()=>keepOneColor(source,red,NaN,"transparent")).toThrow();
  });
  it("rejects animations, unsupported formats and truncated chunks before decode", () => {
    expect(()=>validateKeepColorInput(png())).not.toThrow();expect(()=>validateKeepColorInput(png(true))).toThrow('Animated PNG');
    expect(()=>validateKeepColorInput(png().slice(0,20))).toThrow();
    expect(()=>validateKeepColorInput(new TextEncoder().encode('GIF89a'))).toThrow('static PNG');
    const webp=new Uint8Array([82,73,70,70,14,0,0,0,87,69,66,80,65,78,73,77,2,0,0,0,0,0]);
    expect(()=>validateKeepColorInput(webp)).toThrow('Animated WebP');
    expect(()=>validateKeepColorInput(new Uint8Array([255,216,255,226,0,6,77,80,70,0,255,217]))).toThrow('Multi-picture');
  });
});
