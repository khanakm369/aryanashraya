import { locales, slugs } from "@/i18n";
import { site } from "@/site";

export default function sitemap() {
  return ["", ...slugs.map((s) => `/${s}`)].flatMap((p) =>
    locales.map((l) => ({
      url: `${site.url}/${l}${p}`,
      alternates: { languages: Object.fromEntries(locales.map((x) => [x, `${site.url}/${x}${p}`])) },
    })),
  );
}
