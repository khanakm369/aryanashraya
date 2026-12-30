import { notFound } from "next/navigation";
import en from "@/dictionaries/en.json";
import kn from "@/dictionaries/kn.json";
import { site } from "@/site";

export const dictionaries = { en, kn };
export const locales = Object.keys(dictionaries);

export function getDictionary(lang) {
  if (!Object.hasOwn(dictionaries, lang)) notFound();
  return dictionaries[lang];
}

export const LEGAL = {
  privacy: "Privacy policy",
  terms: "Terms of use",
  refund: "Donation refund policy",
};

export const slugs = [
  "about", "work", "gallery", "news", "donate", "get-involved",
  "transparency", "contact", ...Object.keys(LEGAL),
];

export const dictKey = (slug) => (slug === "get-involved" ? "involved" : slug);

export function pageMeta(lang, path, title, description) {
  const url = (l) => `${site.url}/${l}${path}`;
  return {
    title,
    description,
    alternates: {
      canonical: url(lang),
      languages: { en: url("en"), kn: url("kn"), "x-default": url("en") },
    },
    openGraph: {
      title, description, url: url(lang), siteName: site.name, type: "website",
      locale: `${lang}_IN`, images: ["/photos/home-building.jpg"],
    },
  };
}
