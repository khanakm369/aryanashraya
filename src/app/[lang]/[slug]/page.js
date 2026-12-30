import { notFound } from "next/navigation";
import Legal from "@/components/legal";
import { wrap } from "@/components/ui";
import { views } from "@/components/views";
import { dictKey, getDictionary, LEGAL, pageMeta, slugs } from "@/i18n";

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

async function load(params) {
  const { lang, slug } = await params;
  if (!slugs.includes(slug)) notFound();
  const t = getDictionary(lang);
  const legal = slug in LEGAL;
  const title = legal ? t.labels[slug] : t.pages[dictKey(slug)].title;
  const description = legal ? `${LEGAL[slug]} of Aryana Ashraya.` : t.pages[dictKey(slug)].description;
  return { lang, slug, t, legal, title, description };
}

export async function generateMetadata({ params }) {
  const { lang, slug, t, title, description } = await load(params);
  return pageMeta(lang, `/${slug}`, `${title} | ${t.meta.title.split("|")[0].trim()}`, description);
}

export default async function Page({ params }) {
  const { slug, t, legal, title, description } = await load(params);
  const View = views[slug];
  return (
    <>
      <header className="bg-arch py-10 text-white sm:py-14">
        <div className={wrap}>
          <h1 className="text-3xl font-extrabold sm:text-5xl">{title}</h1>
          <p className="mt-3 max-w-2xl">{legal && t.labels.legalNote ? t.labels.legalNote : description}</p>
        </div>
      </header>
      {legal ? <Legal slug={slug} /> : <View t={t} />}
    </>
  );
}
