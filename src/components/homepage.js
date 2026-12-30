import Image from "next/image";
import Link from "next/link";
import { More, photo, primary, secondary, Section, wrap, Zoom } from "./ui";

export default function Homepage({ lang, t }) {
  const to = (p) => `/${lang}/${p}`;
  return (
    <>
      <section className={`${wrap} grid items-center gap-14 py-14 lg:grid-cols-[1.1fr_1fr] lg:py-24`}>
        <div>
          <h1 className="font-display text-4xl tracking-tight sm:text-5xl lg:text-6xl">{t.hero.title}</h1>
          <p className="mt-6 max-w-lg text-lg text-muted">{t.hero.text}</p>
          <div className="mt-10 flex flex-wrap gap-3">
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

      <ul className={`${wrap} grid divide-y divide-line border-y border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0`}>
        {t.impact.map((i, n) => (
          <li key={i.label} className="py-8 sm:px-8 sm:first:pl-0">
            <Link href={to(n === 1 ? "about" : "work")} className="group block">
              <span className="block font-display text-4xl">{i.value}</span>
              <span className="text-muted group-hover:text-ink">{i.label}</span>
            </Link>
          </li>
        ))}
      </ul>

      <Section title={t.about.title}>
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <p className="text-lg">{t.about.text}</p>
            <h3 className="mt-8 font-display text-2xl">{t.about.missionTitle}</h3>
            <p>{t.about.mission}</p>
            <More href={to("about")} className="mt-6">{t.pages.about.title}</More>
          </div>
          <Zoom name="sankranti-boys" alt="Boys of Aryan Ashraya greeting with folded hands" width={4683} height={3122} labels={t.labels} />
        </div>
      </Section>

      <Section title={t.work.title} className="bg-mist">
        <div className="grid gap-10 md:grid-cols-2">
          <Zoom name="study" alt="Children reading together at the home" width={1599} height={898} labels={t.labels} />
          <ul className="divide-y divide-line border-y border-line">
            {t.work.items.map((i) => (
              <li key={i.title}>
                <Link href={to("work")} className="group block py-5">
                  <h3 className="font-display text-xl group-hover:underline decoration-marigold underline-offset-4">{i.title}</h3>
                  <p className="text-muted">{i.text}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <More href={to("work")} className="mt-8">{t.gurukula.title}</More>
      </Section>

      <Section title={t.stories.title}>
        <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {t.stories.items.map((i) => (
            <li key={i.title} className="border-t border-line pt-5"><h3 className="font-display text-xl">{i.title}</h3><p className="text-muted">{i.text}</p></li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-muted">{t.stories.source}</p>
        <div className="mt-4 flex flex-wrap gap-8">
          <More href={to("gallery")}>{t.labels.allPhotos}</More>
          <More href={to("news")}>{t.labels.allNews}</More>
        </div>
      </Section>

      <Section title={t.involved.title} className="bg-night text-white">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <Zoom name="meals" alt="Children sitting down to a festive meal served on banana leaves" width={1599} height={898} labels={t.labels} />
          <div>
            <p className="text-lg">{t.involved.text}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={to("donate")} className={primary}>{t.hero.donate}</Link>
              <Link href={to("get-involved")} className={`${secondary} !border-white/40 !text-white hover:!border-white`}>{t.hero.volunteer}</Link>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
