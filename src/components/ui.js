import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export const wrap = "mx-auto w-full max-w-6xl px-5";
export const btn = "inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 font-semibold transition-colors";
export const primary = `${btn} bg-marigold text-ink hover:bg-marigold-dark`;
export const secondary = `${btn} border border-ink/30 text-ink hover:border-ink`;

export function Section({ id, title, children, className = "" }) {
  return (
    <section id={id} className={`py-16 sm:py-24 ${className}`}>
      <div className={wrap}>
        {title && <h2 className="mb-10 font-display text-3xl sm:text-4xl">{title}</h2>}
        {children}
      </div>
    </section>
  );
}

export function More({ href, children, className = "" }) {
  return (
    <Link href={href} className={`group inline-flex items-center gap-2 py-1 font-semibold ${className}`}>
      <span className="link">{children}</span>
      <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

export const photo = (name) => `/photos/${name}.jpg`;

// Click to enlarge, using the native popover: no JavaScript. The large view is the original file.
export function Zoom({ name, alt, width, height, labels, caption, eager, sizes = "(min-width: 768px) 50vw, 100vw" }) {
  const id = `zoom-${name}`;
  return (
    <figure>
      <button type="button" popoverTarget={id} className="block w-full cursor-zoom-in overflow-hidden rounded-lg">
        <Image src={photo(name)} alt={alt} width={width} height={height} sizes={sizes} quality={75} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} className="h-auto w-full" />
        <span className="sr-only">{labels.view}</span>
      </button>
      {caption && <figcaption className="mt-3 text-sm text-muted">{caption}</figcaption>}
      <div id={id} popover="auto" className="lightbox">
        <button type="button" popoverTarget={id} popoverTargetAction="hide" className={`${primary} mb-3`}>{labels.close}</button>
        {/* eslint-disable-next-line @next/next/no-img-element -- the untouched original, loaded only when opened */}
        <img src={photo(name)} alt={alt} width={width} height={height} loading="lazy" />
      </div>
    </figure>
  );
}
