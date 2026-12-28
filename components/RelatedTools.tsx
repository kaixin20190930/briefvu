import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { availableTools } from "@/lib/tools/registry";

const contextualRecommendations: Record<string, string[]> = {
  "keep-one-color": ["image-color-picker", "color-palette-from-image", "crop-image", "psd-editor"],
  "pixelate-image": ["crop-image", "resize-image", "color-palette-from-image", "remove-metadata"],
  "print-image-multiple-pages": ["crop-image", "resize-image", "image-converter", "compress-image"],
  "tga-viewer": ["image-converter", "compress-image", "image-to-ico", "remove-metadata"],
  "image-to-ico": ["image-converter", "resize-image", "color-palette-from-image", "compress-image"],
  "image-converter": ["tga-viewer", "image-to-ico", "crop-image", "remove-metadata"],
  "crop-image": ["print-image-multiple-pages", "mirror-image", "add-text-to-photo", "remove-metadata"],
  "rotate-image": ["mirror-image", "crop-image", "add-text-to-photo", "remove-metadata"],
  "mirror-image": ["rotate-image", "crop-image", "add-text-to-photo", "photo-editor"],
  "resize-image": ["print-image-multiple-pages", "remove-metadata", "crop-image", "photo-editor"],
  "compress-image": ["resize-image", "remove-metadata", "image-converter", "photo-editor"],
  "invert-image": ["photo-editor", "image-color-picker", "add-text-to-photo", "mirror-image"],
  "add-text-to-photo": ["remove-metadata", "crop-image", "photo-editor", "image-color-picker"],
  "remove-metadata": ["crop-image", "sprite-sheet", "photo-editor", "image-color-picker"],
  "sprite-sheet": ["pixelate-image", "crop-image", "image-color-picker", "photo-editor"],
  "color-palette-from-image": ["image-color-picker", "keep-one-color", "resize-image", "compress-image"],
  "image-color-picker": ["color-palette-from-image", "keep-one-color", "crop-image", "remove-metadata"],
  "photo-editor": ["pixelate-image", "compress-image", "remove-metadata", "add-text-to-photo"],
  "psd-editor": ["remove-metadata", "image-color-picker", "crop-image", "sprite-sheet"],
};

export function RelatedTools({ currentSlug }: { currentSlug: string }) {
  const currentTool = availableTools.find((tool) => tool.slug === currentSlug);
  const preferredSlugs = contextualRecommendations[currentSlug] ?? [];
  const fallbackTools = availableTools
    .filter((tool) => tool.slug !== currentSlug && !preferredSlugs.includes(tool.slug))
    .sort((a, b) => Number(b.category === currentTool?.category) - Number(a.category === currentTool?.category));
  const preferredTools = preferredSlugs.flatMap((slug) => {
    const tool = availableTools.find((candidate) => candidate.slug === slug);
    return tool ? [tool] : [];
  });
  const relatedTools = [...preferredTools, ...fallbackTools].slice(0, 4);
  if (!relatedTools.length) return null;

  return (
    <section className="related-tools" aria-labelledby="related-tools-title">
      <div>
        <span className="section-label">Continue your workflow</span>
        <h2 id="related-tools-title">{currentTool?.category === "Images" || currentSlug === "image-color-picker" ? "Continue with another image tool" : "More Free Tools from BriefVu"}</h2>
      </div>
      <div className="related-tool-links">
        {relatedTools.map((tool) => (
          <Link href={tool.href} key={tool.slug}>
            <span><strong>{tool.name}</strong><small>{tool.shortDescription}</small></span>
            <ArrowRight size={18} />
          </Link>
        ))}
        <Link className="related-tools-all" href="/tools">
          <span><strong>View all BriefVu tools</strong><small>Browse every available browser utility.</small></span>
          <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}
