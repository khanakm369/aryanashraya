"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { primary, wrap } from "./ui";

const links = [
  ["about", "about"], ["work", "work"], ["gallery", "gallery"], ["news", "stories"],
  ["get-involved", "involved"], ["transparency", "transparency"], ["contact", "contact"],
];

export default function Navbar({ lang, name, nav, titles }) {
  const path = usePathname();
  const other = lang === "en" ? "kn" : "en";
  const items = links.map(([slug, key]) => {
    const href = `/${lang}/${slug}`;
    return (
      <Link key={slug} href={href} aria-current={path === href ? "page" : undefined}
        className="py-2 font-medium hover:text-arch aria-[current=page]:text-arch aria-[current=page]:underline underline-offset-8">
        {nav[key] ?? titles[key]}
      </Link>
    );
  });
  const switcher = (
    <Link href={path.replace(`/${lang}`, `/${other}`)} lang={other} hrefLang={other} className="font-semibold text-arch">
      {other === "kn" ? "ಕನ್ನಡ" : "English"}
    </Link>
  );
  return (
    <header className="sticky top-0 z-20 border-b border-arch/10 bg-white/95 backdrop-blur">
      <div className={`${wrap} flex h-16 items-center justify-between gap-4`}>
        <Link href={`/${lang}`} className="whitespace-nowrap text-lg font-extrabold text-arch sm:text-xl">{name}</Link>
        <nav className="hidden items-center gap-5 text-sm lg:flex">{items}</nav>
        <div className="flex items-center gap-3">
          {switcher}
          <Link href={`/${lang}/donate`} className={`${primary} !px-4 !py-2 text-sm`}>{nav.donate}</Link>
          <details key={path} className="lg:hidden">
            <summary className="cursor-pointer list-none p-2" aria-label={nav.menu}><Menu aria-hidden /></summary>
            <nav className="absolute inset-x-0 top-16 flex flex-col gap-1 border-b border-arch/10 bg-white px-5 py-4 shadow-lg">{items}</nav>
          </details>
        </div>
      </div>
    </header>
  );
}
