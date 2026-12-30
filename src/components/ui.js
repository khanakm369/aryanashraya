import Image from "next/image";

export const wrap = "mx-auto w-full max-w-6xl px-5";
export const btn = "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold transition-colors";
export const primary = `${btn} bg-marigold text-ink hover:bg-marigold-dark`;
export const secondary = `${btn} border-2 border-arch text-arch hover:bg-arch hover:text-white`;

export function Section({ id, title, children, className = "" }) {
  return (
    <section id={id} className={`py-14 sm:py-20 ${className}`}>
      <div className={wrap}>
        {title && <h2 className="mb-8 text-3xl font-bold text-arch sm:text-4xl">{title}</h2>}
        {children}
      </div>
    </section>
  );
}

export const photo = (name) => `/photos/${name}.jpg`;

// Click to enlarge, using the native popover: no JavaScript. The large view is the original file.
export function Zoom({ name, alt, width, height, labels, caption, sizes = "(min-width: 768px) 50vw, 100vw" }) {
  const id = `zoom-${name}`;
  return (
    <figure>
      <button type="button" popoverTarget={id} className="block w-full cursor-zoom-in overflow-hidden rounded-xl">
        <Image src={photo(name)} alt={alt} width={width} height={height} sizes={sizes} quality={90} className="h-auto w-full" />
        <span className="sr-only">{labels.view}</span>
      </button>
      {caption && <figcaption className="mt-2 text-sm font-medium">{caption}</figcaption>}
      <div id={id} popover="auto" className="lightbox">
        <button type="button" popoverTarget={id} popoverTargetAction="hide" className={`${primary} mb-3`}>{labels.close}</button>
        {/* eslint-disable-next-line @next/next/no-img-element -- the untouched original, loaded only when opened */}
        <img src={photo(name)} alt={alt} width={width} height={height} loading="lazy" />
      </div>
    </figure>
  );
}
