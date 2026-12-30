import { Anek_Kannada, Anek_Latin, Tiro_Kannada } from "next/font/google";
import Link from "next/link";
import Navbar from "@/components/navbar";
import { wrap } from "@/components/ui";
import { dictKey, getDictionary, LEGAL, locales, pageMeta } from "@/i18n";
import { site } from "@/site";
import "../globals.css";

const latin = Anek_Latin({ subsets: ["latin"], variable: "--font-latin" });
const kannada = Anek_Kannada({ subsets: ["kannada"], variable: "--font-kannada" });

const serif = Tiro_Kannada({ subsets: ["latin", "kannada"], weight: "400", variable: "--font-serif" });

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const { meta } = getDictionary(lang);
  return {
    metadataBase: new URL(site.url),
    ...pageMeta(lang, "", meta.title, meta.description),
    keywords: ["children's home in Bangalore", "orphanage near Devanahalli", "NGO in Bangalore for children education", "donate to orphanage Bangalore", "sponsor a child's education", "donate meals to children", "80G donation NGO Karnataka", "volunteer NGO Bangalore"],
  };
}

export default async function RootLayout({ children, params }) {
  const { lang } = await params;
  const t = getDictionary(lang);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NGO",
    name: site.name,
    alternateName: [site.altName, site.trust, "Vani Vidyashraya"],
    url: site.url,
    email: site.email,
    telephone: site.phones[0].replaceAll(" ", ""),
    image: `${site.url}/photos/home-building.jpg`,
    address: { "@type": "PostalAddress", streetAddress: "Survey No 54/6, Yeliyuru Village, Channarayapatna Hobli", addressLocality: "Devanahalli Taluk", addressRegion: "Karnataka", postalCode: "562110", addressCountry: "IN" },
    geo: { "@type": "GeoCoordinates", latitude: 13.244491, longitude: 77.655172 },
  };
  const titles = { gallery: t.labels.gallery, transparency: t.labels.transparency };
  const page = (slug) => [t.nav[slug === "news" ? "stories" : slug === "get-involved" ? "involved" : slug] ?? titles[slug], `/${lang}/${slug}`];
  const columns = [
    [t.labels.explore, ["about", "work", "gallery", "news"].map(page)],
    [t.labels.support, ["donate", "get-involved", "transparency", "contact"].map(page)],
    [t.labels.official, [["NGO Darpan", "https://ngodarpan.gov.in"], ["Income Tax Department", "https://www.incometax.gov.in"], ["FCRA online", "https://fcraonline.nic.in"], ["YouTube", site.youtube]]],
  ];
  return (
    <html lang={lang} className={`${latin.variable} ${kannada.variable} ${serif.variable}`} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-30 focus:bg-marigold focus:p-3">{t.nav.skip}</a>
        <Navbar lang={lang} name={site.name} nav={t.nav} titles={titles} />
        <main id="main">{children}</main>
        <footer className="bg-night text-sm text-white/75">
          <div className={`${wrap} grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]`}>
            <address className="not-italic">
              <p className="font-display text-2xl text-white">{site.name}</p>
              <p className="mt-1">{site.trust}</p>
              <p className="mt-4 max-w-xs"><a className="link" href={site.mapUrl} target="_blank" rel="noopener noreferrer">{site.address}</a></p>
              <p className="mt-4">{site.phones.map((p) => <a key={p} className="link mr-4 inline-block py-1" href={`tel:${p.replaceAll(" ", "")}`}>{p}</a>)}</p>
              <a className="link inline-block break-all py-1" href={`mailto:${site.email}`}>{site.email}</a>
            </address>
            {columns.map(([heading, items]) => (
              <nav key={heading} aria-label={heading}>
                <p className="mb-3 font-semibold text-white">{heading}</p>
                <ul>
                  {items.map(([label, href]) => (
                    <li key={href}>
                      {href.startsWith("/")
                        ? <Link href={href} className="inline-block py-1.5 hover:text-white">{label}</Link>
                        : <a href={href} target="_blank" rel="noopener noreferrer" className="inline-block py-1.5 hover:text-white">{label}</a>}
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
          <div className={`${wrap} flex flex-wrap gap-x-6 gap-y-1 border-t border-white/15 py-6`}>
            <span className="mr-auto py-1">{site.trust}</span>
            {Object.keys(LEGAL).map((k) => <Link key={k} href={`/${lang}/${k}`} className="py-1 hover:text-white">{t.labels[k]}</Link>)}
          </div>
        </footer>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
