import Image from "next/image";
import Link from "next/link";
import { photo, primary, secondary, Section, wrap, Zoom } from "./ui";

export default function Homepage({ lang, t }) {
  const to = (p) => `/${lang}/${p}`;
  return (
    <>
      <section className={`${wrap} grid items-center gap-10 py-10 lg:grid-cols-[1.05fr_1fr] lg:py-16`}>
        <div>
          <h1 className="text-4xl font-extrabold leading-tight text-ink sm:text-5xl lg:text-6xl">{t.hero.title}</h1>
          <p className="mt-6 max-w-xl text-lg">{t.hero.text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={to("donate")} className={primary}>{t.hero.donate}</Link>
            <Link href={to("get-involved")} className={secondary}>{t.hero.volunteer}</Link>
          </div>
        </div>
        {/* The arch echoes the gate of the Vani Vidyashraya home. */}
        <div className="arch relative aspect-4/5 overflow-hidden sm:aspect-square">
          <Image src={photo("home-building")} alt="Vani Vidyashraya, the girls' home, with its painted gate arch near Devanahalli"
            fill preload quality={90} sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-[68%_50%]" />
        </div>
      </section>

      <dl className="bg-arch text-white">
        <div className={`${wrap} grid gap-6 py-10 sm:grid-cols-3`}>
          {t.impact.map((i) => (
            <div key={i.label} className="flex flex-col-reverse">
              <dt>{i.label}</dt>
              <dd className="text-4xl font-extrabold text-marigold">{i.value}</dd>
            </div>
          ))}
        </div>
      </dl>

      <Section title={t.about.title}>
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <p className="text-lg">{t.about.text}</p>
            <h3 className="mt-6 text-xl font-bold">{t.about.missionTitle}</h3>
            <p>{t.about.mission}</p>
            <Link href={to("about")} className={`${secondary} mt-6`}>{t.pages.about.title}</Link>
          </div>
          <Zoom name="sankranti-boys" alt="Boys of Aryan Ashraya greeting with folded hands" width={4683} height={3122} labels={t.labels} />
        </div>
      </Section>

      <Section title={t.work.title} className="bg-mist">
        <div className="grid gap-10 md:grid-cols-2">
          <Zoom name="study" alt="Children reading together at the home" width={1599} height={898} labels={t.labels} />
          <ul className="grid gap-6">
            {t.work.items.map((i) => (
              <li key={i.title} className="border-l-4 border-marigold pl-4">
                <h3 className="text-xl font-bold">{i.title}</h3>
                <p>{i.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <Link href={to("work")} className={`${secondary} mt-8`}>{t.gurukula.title}</Link>
      </Section>

      <Section title={t.stories.title}>
        <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {t.stories.items.map((i) => (
            <li key={i.title}><h3 className="text-xl font-bold">{i.title}</h3><p>{i.text}</p></li>
          ))}
        </ul>
        <p className="mt-6 text-sm">{t.stories.source}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href={to("gallery")} className={secondary}>{t.labels.allPhotos}</Link>
          <Link href={to("news")} className={secondary}>{t.labels.allNews}</Link>
        </div>
      </Section>

      <Section title={t.involved.title} className="bg-ink text-white [&_h2]:text-white">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <Zoom name="meals" alt="Children sitting down to a festive meal served on banana leaves" width={1599} height={898} labels={t.labels} />
          <div>
            <p className="text-lg">{t.involved.text}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={to("donate")} className={primary}>{t.hero.donate}</Link>
              <Link href={to("get-involved")} className={`${secondary} !border-white !text-white hover:!bg-white hover:!text-ink`}>{t.hero.volunteer}</Link>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
