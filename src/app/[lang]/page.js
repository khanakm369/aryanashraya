import Homepage from "@/components/homepage";
import { getDictionary } from "@/i18n";

export default async function Page({ params }) {
  const { lang } = await params;
  return <Homepage lang={lang} t={getDictionary(lang)} />;
}
