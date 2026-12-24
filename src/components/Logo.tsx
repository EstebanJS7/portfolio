import { existsSync } from "node:fs";
import path from "node:path";
import type { CSSProperties } from "react";

const extensions = ["svg", "png", "webp"];

/**
 * Files drawn in white on a transparent background, with details in a second colour.
 * A luminance mask keeps those details visible as cut-outs; an alpha mask would fill them in.
 */
const luminanceMasks = new Set(["banco-atlas"]);

function findFile(folder: string, slug: string) {
  const extension = extensions.find((ext) =>
    existsSync(path.join(process.cwd(), "public", folder, `${slug}.${ext}`)),
  );
  return extension ? `/${folder}/${slug}.${extension}` : null;
}

function maskStyle(src: string, mode: "alpha" | "luminance" = "alpha") {
  return {
    maskImage: `url(${src})`,
    WebkitMaskImage: `url(${src})`,
    maskMode: mode,
  } as CSSProperties;
}

/**
 * Shows the company logo when a file named after `slug` exists in public/logos
 * (svg, png or webp). Until then it falls back to the company name as text.
 *
 * The file is used as a mask, so every logo is painted in one tone (the element's
 * text colour) whatever colours the original file has.
 */
export function Logo({ slug, name, className = "" }: { slug: string; name: string; className?: string }) {
  const src = findFile("logos", slug);

  if (!src) {
    return <span className={`logo logo-text ${className}`}>{name}</span>;
  }

  return (
    <span
      className={`logo logo-mark ${className}`}
      role="img"
      aria-label={name}
      data-logo={slug}
      style={maskStyle(src, luminanceMasks.has(slug) ? "luminance" : "alpha")}
    >
      {/* Hidden copy: it only gives the mask its width and height. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" aria-hidden="true" />
    </span>
  );
}

/** Small one-tone technology icons from public/tech. Missing files are skipped. */
export function TechIcons({ slugs }: { slugs?: string[] }) {
  const sources = (slugs ?? [])
    .map((slug) => findFile("tech", slug))
    .filter((src): src is string => src !== null);

  if (sources.length === 0) return null;

  return (
    <span className="tech-icons" aria-hidden="true">
      {sources.map((src) => (
        <span key={src} className="tech-icon" style={maskStyle(src)} />
      ))}
    </span>
  );
}
