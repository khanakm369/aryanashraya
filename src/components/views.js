import { ExternalLink } from "lucide-react";
import { drive, events, newsletters, reports } from "@/data";
import { site } from "@/site";
import Link from "next/link";
import { More, primary, secondary, Section, Zoom } from "./ui";
import VolunteerForm from "./volunteer-form";

const grid2 = "grid gap-8 md:grid-cols-2";

function DocList({ items, hint }) {
  return (
    <>
      <p className="mb-4 text-sm">{hint}</p>
      <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(([label, id]) => (
          <li key={id} className="border-b border-line">
            <a href={drive(id)} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-3 py-3 font-medium hover:underline decoration-marigold underline-offset-4">
              {label}<ExternalLink aria-hidden className="size-4 shrink-0" />
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}

function About({ t, lang }) {
  return (
    <>
      <Section title={t.story.title}>
        <div className={grid2}>
          <div className="space-y-4 text-lg"><p>{t.about.text}</p>{t.story.paras.map((p) => <p key={p}>{p}</p>)}<div className="flex flex-wrap gap-8"><More href={`/${lang}/work`}>{t.gurukula.title}</More><More href={`/${lang}/transparency`}>{t.labels.transparency}</More></div></div>
          <Zoom name="community" alt="Collage of the Ashraya family at festivals and functions" width={2038} height={1536} labels={t.labels} />
        </div>
      </Section>
      <Section className="bg-mist">
        <div className={grid2}>
          <div><h2 className="mb-5 font-display text-3xl">{t.vision.title}</h2>{t.vision.paras.map((p) => <p key={p} className="mb-3">{p}</p>)}</div>
          <div><h2 className="mb-5 font-display text-3xl">{t.about.missionTitle}</h2><p>{t.missionFull}</p></div>
        </div>
      </Section>
      <Section title={t.founders.title}>
        <div className={grid2}>
          {t.founders.items.map((f, i) => (
            <div key={f.name}>
              <Zoom name={i ? "srinivas" : "manjula"} alt={f.name} width={i ? 3097 : 3765} height={i ? 1740 : 2510} labels={t.labels} />
              <h3 className="mt-4 font-display text-2xl">{f.name}</h3>
              <p className="text-muted">{f.role}</p>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}

function Work({ t, lang }) {
  const g = t.gurukula;
  return (
    <>
      <Section title={t.work.title}>
        <ul className={grid2}>
          {t.work.items.map((i) => (
            <li key={i.title} className="border-t border-line pt-5"><h3 className="font-display text-xl">{i.title}</h3><p>{i.text}</p></li>
          ))}
        </ul>
      </Section>
      <Section title={g.title} className="bg-mist">
        <div className={grid2}>
          <div>
            <p className="text-lg">{g.intro}</p>
            <ul className="my-4 list-disc space-y-1 pl-5">{g.points.map((p) => <li key={p}>{p}</li>)}</ul>
            <p>{g.youth}</p>
            <p className="mt-4 text-xl font-semibold">{g.goal}</p>
            <More href={`/${lang}/donate`} className="mt-4">{t.hero.donate}</More>
          </div>
          <Zoom name="school-plan" alt={g.plan} caption={g.plan} width={2048} height={1006} labels={t.labels} />
        </div>
        <h3 className="mt-12 mb-4 font-display text-2xl">{g.progress}</h3>
        <div className={grid2}>
          {[[2048, 1132], [1500, 829], [1957, 1024], [1500, 900], [1800, 678]].map(([w, h], i) => (
            <Zoom key={i} name={`build-${i + 1}`} alt={`${g.progress} ${i + 1}`} width={w} height={h} labels={t.labels} />
          ))}
        </div>
      </Section>
      <Privileges t={t} />
    </>
  );
}

function Privileges({ t }) {
  return (
    <Section title={t.privileges.title}>
      <ul className="grid gap-8 md:grid-cols-3">
        {t.privileges.items.map((p) => (
          <li key={p.name} className="border-t border-line pt-5">
            <h3 className="font-display text-xl">{p.name}</h3>
            <p className="font-semibold">{p.amount}</p>
            <p>{p.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Gallery({ t }) {
  return (
    <Section>
      <div className="grid gap-10">
        {events.map((e, i) => (
          <Zoom key={e} name={`event-${String(i + 1).padStart(2, "0")}`} alt={`${e} at Aryan Ashraya`} caption={e}
            width={2048} height={676} sizes="(min-width: 1152px) 1112px, 100vw" eager={i === 0} labels={t.labels} />
        ))}
      </div>
    </Section>
  );
}

function News({ t }) {
  return (
    <>
      <Section title={t.stories.source}>
        <ul className={grid2}>
          {t.stories.items.map((i) => <li key={i.title}><h3 className="font-display text-xl">{i.title}</h3><p>{i.text}</p></li>)}
        </ul>
        <a href={site.youtube} target="_blank" rel="noopener noreferrer" className={`${secondary} mt-8`}>{t.labels.video}</a>
      </Section>
      <Section title={t.labels.newsletters} className="bg-mist"><DocList items={newsletters} hint={t.labels.opens} /></Section>
    </>
  );
}

function Donate({ t, lang }) {
  const d = t.donate;
  const upi = `upi://pay?pa=MSNAVACHETHANADHARMARTHASAMSTHEGALU.eazypay@icici&pn=${encodeURIComponent("M/S.NAVACHETHANA DHARMARTHA SAMSTHEGALU")}&tr=EZYS9066414642&cu=INR&mc=7392`;
  const faq = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: d.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <>
      <Section>
        <p className="mb-8 max-w-2xl text-xl">{d.intro}</p>
        <div className="grid gap-10 md:grid-cols-[18rem_1fr]">
          <div>
            <Zoom name="upi-qr" alt={d.scan} caption={d.scan} width={720} height={1357} sizes="18rem" labels={t.labels} />
            <a href={upi} className={`${primary} mt-4 w-full md:hidden`}>{d.upi}</a>
          </div>
          <div>
            <h2 className="mb-3 font-display text-2xl">{d.bank}</h2>
            <dl className="max-w-xl">
              {site.bank.map(([k, v]) => (
                <div key={k} className="grid gap-1 border-b border-line py-3 sm:grid-cols-[10rem_1fr]"><dt>{k}</dt><dd className="font-bold break-words select-all">{v}</dd></div>
              ))}
            </dl>
            <p className="mt-4 max-w-xl rounded-lg bg-mist p-4">{d.safety}</p>
            <p className="mt-3 max-w-xl text-sm">{d.foreign} <a className="link" href="https://fcraonline.nic.in" target="_blank" rel="noopener noreferrer">FCRA</a></p>
            <p className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm">
              {["refund", "privacy", "terms"].map((k) => <Link key={k} className="link py-1" href={`/${lang}/${k}`}>{t.labels[k]}</Link>)}
              <Link className="link py-1" href={`/${lang}/transparency`}>80G, 12AB</Link>
            </p>
            <h2 className="mt-8 mb-2 font-display text-2xl">{d.receiptTitle}</h2>
            <p className="max-w-xl">{d.receipt}</p>
            <a href={`mailto:${site.email}?subject=80G%20receipt`} className={`${secondary} mt-4`}>{d.receiptButton}</a>
          </div>
        </div>
      </Section>
      <Section title={d.mealsTitle} className="bg-mist">
        <div className={grid2}>
          <ul>{d.meals.map((m) => <li key={m.name} className="flex justify-between gap-4 border-b border-line py-4 text-lg"><span>{m.name}</span><strong>{m.amount}</strong></li>)}</ul>
          <Zoom name="diwali-lamp" alt="A child holding a tray of lit lamps" width={1042} height={1178} labels={t.labels} />
        </div>
      </Section>
      <Privileges t={t} />
      <Section title={d.faqTitle}>
        {d.faq.map((f) => <details key={f.q} className="border-b border-line py-4"><summary className="cursor-pointer text-lg font-bold">{f.q}</summary><p className="mt-2 max-w-2xl">{f.a}</p></details>)}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq).replace(/</g, "\\u003c") }} />
      </Section>
    </>
  );
}

function Involved({ t }) {
  return (
    <>
      <Section>
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {t.involved.items.map((i) => <li key={i.title} className="border-t border-line pt-5"><h2 className="font-display text-xl">{i.title}</h2><p>{i.text}</p></li>)}
        </ul>
      </Section>
      <Section title={t.form.title} className="bg-mist"><VolunteerForm t={t.form} email={site.email} /></Section>
    </>
  );
}

function Transparency({ t }) {
  return (
    <>
      <Section title={t.labels.registrations}>
        <p className="mb-4 text-lg font-semibold">{site.trust}</p>
        <dl className="max-w-xl">
          {site.registrations.map(([k, v]) => <div key={k} className="grid gap-1 border-b border-line py-3 sm:grid-cols-[12rem_1fr]"><dt>{k}</dt><dd className="font-bold break-words">{v}</dd></div>)}
        </dl>
        <p className="mt-8 font-semibold">{t.labels.verify}</p>
        <ul className="mt-2 flex flex-wrap gap-x-6">
          {[["NGO Darpan", "https://ngodarpan.gov.in"], ["Income Tax Department", "https://www.incometax.gov.in"], ["MCA (CSR)", "https://www.mca.gov.in"], ["Udyam", "https://udyamregistration.gov.in"]].map(([n, u]) => (
            <li key={u}><a className="link inline-block py-1" href={u} target="_blank" rel="noopener noreferrer">{n}</a></li>
          ))}
        </ul>
      </Section>
      <Section title={t.labels.reports} className="bg-mist"><DocList items={reports} hint={t.labels.opens} /></Section>
    </>
  );
}

function Contact({ t }) {
  const c = t.contact;
  return (
    <Section>
      <div className={grid2}>
        <address className="space-y-5 not-italic">
          <div><h2 className="font-bold">{c.address}</h2><p>{site.address}</p><a className="link font-semibold" href={site.mapUrl} target="_blank" rel="noopener noreferrer">{c.map}</a></div>
          <div><h2 className="font-bold">{c.phone}</h2>{site.phones.map((p) => <p key={p}><a className="link inline-block py-1" href={`tel:${p.replaceAll(" ", "")}`}>{p}</a></p>)}</div>
          <div><h2 className="font-bold">{c.email}</h2><a className="link inline-block break-all py-1" href={`mailto:${site.email}`}>{site.email}</a></div>
        </address>
        <Zoom name="home-building" alt="The Vani Vidyashraya building and gate" width={1600} height={899} labels={t.labels} />
      </div>
    </Section>
  );
}

export const views = {
  about: About, work: Work, gallery: Gallery, news: News, donate: Donate,
  "get-involved": Involved, transparency: Transparency, contact: Contact,
};
