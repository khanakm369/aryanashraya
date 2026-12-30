import Link from "next/link";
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

const order = ["about", "work", "gallery", "news", "donate", "get-involved", "transparency", "contact"];

// Two onward links, so no page is a dead end.
function Onward({ lang, slug, t }) {
  const at = order.indexOf(slug);
  return (
    <nav aria-label={t.labels.next} className="border-t border-line">
      <div className={`${wrap} grid gap-6 py-12 sm:grid-cols-2`}>
        {[1, 2].map((n) => order[(at + n) % order.length]).map((s) => (
          <Link key={s} href={`/${lang}/${s}`} className="group rounded-lg border border-line p-6 transition-colors hover:border-ink">
            <span className="text-sm text-muted">{t.labels.next}</span>
            <span className="mt-1 block font-display text-2xl group-hover:underline decoration-marigold underline-offset-4">{t.pages[dictKey(s)].title}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}

export default async function Page({ params }) {
  const { lang, slug, t, legal, title, description } = await load(params);
  const View = views[slug];
  return (
    <>
      <header className="border-b border-line bg-mist">
        <div className={`${wrap} py-12 sm:py-16`}>
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted">
            <Link href={`/${lang}`} className="link inline-block py-1">{t.labels.crumb}</Link>
            <span aria-hidden className="px-2">/</span>
            <span aria-current="page">{title}</span>
          </nav>
          <h1 className="max-w-3xl font-display text-4xl tracking-tight sm:text-5xl">{title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">{legal && t.labels.legalNote ? t.labels.legalNote : description}</p>
        </div>
      </header>
      {legal ? <Legal slug={slug} /> : <View t={t} lang={lang} />}
      {!legal && <Onward lang={lang} slug={slug} t={t} />}
    </>
  );
}
