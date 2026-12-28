import { photocraftRuntimeReady } from "../photocraft";
import { wordcraftRuntimeReady } from "../wordcraft";

export type ToolStatus = "available" | "coming-soon";
export type ToolTier = "free" | "pro";

export type ToolRegistryEntry = {
  slug: string;
  name: string;
  shortDescription: string;
  href: string;
  category: string;
  status: ToolStatus;
  tier: ToolTier;
  discoverable?: boolean;
};

export const toolRegistry: readonly ToolRegistryEntry[] = [
  { slug: "keep-one-color", name: "Keep One Color", shortDescription: "Keep a selected image color, make the rest transparent or gray, and export PNG locally.", href: "/tools/keep-one-color", category: "Images", status: "available", tier: "free" },
  { slug: "pixelate-image", name: "Pixelate Image", shortDescription: "Pixelate or soften an image or selected area with palette and dithering controls.", href: "/tools/pixelate-image", category: "Images", status: "available", tier: "free" },
  { slug: "print-image-multiple-pages", name: "Print Image on Multiple Pages", shortDescription: "Tile an image across A4 or Letter pages and export a printable PDF locally.", href: "/tools/print-image-multiple-pages", category: "Images", status: "available", tier: "free" },
  { slug: "tga-viewer", name: "TGA Viewer", shortDescription: "Open, inspect, and convert supported TGA files without uploading them.", href: "/tools/tga-viewer", category: "Images", status: "available", tier: "free" },
  { slug: "image-to-ico", name: "PNG to ICO Converter", shortDescription: "Convert PNG to ICO, make favicons, and export Chrome extension icon packs.", href: "/tools/image-to-ico", category: "Images", status: "available", tier: "free" },
  {
    slug: "color-palette-from-image",
    name: "Color Palette From Image",
    shortDescription: "Extract dominant colors, an average color, and CSS or JSON palettes locally.",
    href: "/tools/color-palette-from-image",
    category: "Images",
    status: "available",
    tier: "free",
  },
  {
    slug: "invisible-text",
    name: "Invisible Text Generator",
    shortDescription: "Generate, copy and paste invisible text, then verify which Unicode characters survived.",
    href: "/tools/invisible-text",
    category: "Text",
    status: "available",
    tier: "free",
  },
  {
    slug: "image-color-picker",
    name: "Image Color Picker",
    shortDescription: "Pick exact HEX, RGB and HSL colors from any image or screenshot.",
    href: "/tools/image-color-picker",
    category: "Images",
    status: "available",
    tier: "free",
  },
  {
    slug: "text-reverser",
    name: "Text Reverser",
    shortDescription: "Reverse characters, words, individual words, or sentences without breaking emoji.",
    href: "/tools/text-reverser",
    category: "Text",
    status: "available",
    tier: "free",
  },
  {
    slug: "character-remover",
    name: "Character Remover",
    shortDescription: "Remove punctuation, numbers, whitespace, symbols, emoji, or exact characters.",
    href: "/tools/character-remover",
    category: "Text",
    status: "available",
    tier: "free",
  },
  {
    slug: "text-to-lrc",
    name: "Text to LRC Converter",
    shortDescription: "Add timestamps to lyric lines and download a synchronized LRC file.",
    href: "/tools/text-to-lrc",
    category: "Audio & Lyrics",
    status: "available",
    tier: "free",
  },
  {
    slug: "image-converter",
    name: "Image Converter",
    shortDescription: "Convert JPG, PNG, WebP, AVIF, and supported TGA images locally.",
    href: "/tools/image-converter",
    category: "Images",
    status: "available",
    tier: "free",
  },
  {
    slug: "remove-metadata",
    name: "Metadata Remover",
    shortDescription: "Inspect and remove recognized EXIF, XMP, C2PA, text, and color-profile blocks locally.",
    href: "/tools/remove-metadata",
    category: "Images",
    status: "available",
    tier: "free",
  },
  {
    slug: "sprite-sheet",
    name: "Sprite Sheet Maker",
    shortDescription: "Arrange image frames, export PNG and JSON, or convert GIF animations locally.",
    href: "/tools/sprite-sheet",
    category: "Images",
    status: "available",
    tier: "free",
  },
  {
    slug: "wordcraft-online",
    discoverable: false,
    name: "WordCraft Online",
    shortDescription: "Open and edit Word documents with an open-source browser word processor.",
    href: "/tools/wordcraft-online",
    category: "Documents",
    status: wordcraftRuntimeReady ? "available" : "coming-soon",
    tier: "free",
  },
  {
    slug: "psd-editor",
    name: "PSD Editor",
    shortDescription: "Edit images with layers, masks, adjustments, and PSD support in your browser.",
    href: "/tools/psd-editor",
    category: "Images",
    status: photocraftRuntimeReady ? "available" : "coming-soon",
    tier: "free",
  },
  {
    slug: "crop-image",
    name: "Image Cropper",
    shortDescription: "Crop an image with preset or custom aspect ratios without uploading it.",
    href: "/tools/crop-image",
    category: "Images",
    status: "available",
    tier: "free",
  },
  {
    slug: "rotate-image",
    name: "Rotate Image",
    shortDescription: "Rotate or flip a PNG, JPEG, or WebP image directly in your browser.",
    href: "/tools/rotate-image",
    category: "Images",
    status: "available",
    tier: "free",
  },
  {
    slug: "mirror-image",
    name: "Mirror Image",
    shortDescription: "Flip an image horizontally or vertically without uploading it.",
    href: "/tools/mirror-image",
    category: "Images",
    status: "available",
    tier: "free",
  },
  {
    slug: "resize-image",
    name: "Resize Image",
    shortDescription: "Change image dimensions by exact pixels or percentage while preserving aspect ratio.",
    href: "/tools/resize-image",
    category: "Images",
    status: "available",
    tier: "free",
  },
  {
    slug: "compress-image",
    name: "Compress Image",
    shortDescription: "Reduce JPG or WebP file size with explicit quality and size comparison.",
    href: "/tools/compress-image",
    category: "Images",
    status: "available",
    tier: "free",
  },
  {
    slug: "invert-image",
    name: "Invert Image",
    shortDescription: "Invert image colors and export a private negative-effect copy.",
    href: "/tools/invert-image",
    category: "Images",
    status: "available",
    tier: "free",
  },
  {
    slug: "add-text-to-photo",
    name: "Add Text to Photo",
    shortDescription: "Add and position a caption, label, or simple watermark on a photo.",
    href: "/tools/add-text-to-photo",
    category: "Images",
    status: "available",
    tier: "free",
  },
  {
    slug: "rea-mcp-config",
    discoverable: false,
    name: "REA MCP Setup Helper",
    shortDescription: "Generate official REA setup, verification, and troubleshooting commands for your AI coding agent.",
    href: "/tools/rea-mcp-config",
    category: "Developer",
    status: "available",
    tier: "free",
  },
  {
    slug: "photo-editor",
    name: "Browser Photo Editor",
    shortDescription: "Crop, rotate, adjust, and add text to images in one focused editor.",
    href: "/tools/photo-editor",
    category: "Images",
    status: "available",
    tier: "free",
  },
] as const;

export const availableTools = toolRegistry.filter(
  (tool) => tool.status === "available" && tool.discoverable !== false,
);
