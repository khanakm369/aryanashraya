"use client";

import { primary } from "./ui";

// shortcut: sends by the visitor's email app and stores nothing; needs a database once an admin dashboard exists.
export default function VolunteerForm({ t, email }) {
  function send(e) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = [`${t.name}: ${d.get("name")}`, `${t.phone}: ${d.get("phone")}`, `${t.interest} ${d.get("interest")}`, "", d.get("message")].join("\n");
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(t.title)}&body=${encodeURIComponent(body)}`;
  }
  const field = "mt-1 w-full rounded-lg border border-ink/30 bg-white px-4 py-3";
  return (
    <form onSubmit={send} className="grid max-w-xl gap-4">
      <p>{t.intro}</p>
      <label className="font-medium">{t.name}<input name="name" required autoComplete="name" className={field} /></label>
      <label className="font-medium">{t.phone}<input name="phone" type="tel" required autoComplete="tel" pattern="[0-9+ \-]{8,15}" className={field} /></label>
      <label className="font-medium">{t.interest}
        <select name="interest" className={field}>{t.options.map((o) => <option key={o}>{o}</option>)}</select>
      </label>
      <label className="font-medium">{t.message}<textarea name="message" rows={3} maxLength={800} className={field} /></label>
      <label className="flex gap-3 text-sm"><input type="checkbox" required className="mt-1 size-4 shrink-0" />{t.consent}</label>
      <button className={`${primary} justify-self-start`}>{t.send}</button>
    </form>
  );
}
