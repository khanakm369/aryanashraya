import { Anek_Kannada, Anek_Latin } from "next/font/google";
import Link from "next/link";
import Navbar from "@/components/navbar";
import { wrap } from "@/components/ui";
import { dictKey, getDictionary, LEGAL, locales, pageMeta } from "@/i18n";
import { site } from "@/site";
import "../globals.css";

const latin = Anek_Latin({ subsets: ["latin"], variable: "--font-latin" });
const kannada = Anek_Kannada({ subsets: ["kannada"], variable: "--font-kannada" });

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
  const titles = Object.fromEntries(["gallery", "transparency"].map((k) => [dictKey(k), k === "gallery" ? (lang === "kn" ? "ಚಿತ್ರಶಾಲೆ" : "Gallery") : (lang === "kn" ? "ಪಾರದರ್ಶಕತೆ" : "Transparency")]));
  return (
    <html lang={lang} className={`${latin.variable} ${kannada.variable}`} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-30 focus:bg-marigold focus:p-3">{t.nav.skip}</a>
        <Navbar lang={lang} name={site.name} nav={t.nav} titles={titles} />
        <main id="main">{children}</main>
        <footer className="border-t-8 border-marigold bg-mist py-10 text-sm">
          <div className={`${wrap} grid gap-6 sm:grid-cols-3`}>
            <div><p className="text-lg font-extrabold text-arch">{site.name}</p><p>{site.trust}</p><p className="mt-2">{site.address}</p></div>
            <div><p className="font-bold">{t.contact.title}</p>{site.phones.map((p) => <p key={p}><a href={`tel:${p.replaceAll(" ", "")}`}>{p}</a></p>)}<a className="break-all" href={`mailto:${site.email}`}>{site.email}</a></div>
            <nav className="flex flex-col gap-1">
              <Link href={`/${lang}/donate`}>{t.nav.donate}</Link>
              {Object.keys(LEGAL).map((k) => <Link key={k} href={`/${lang}/${k}`}>{t.labels[k]}</Link>)}
            </nav>
          </div>
        </footer>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
