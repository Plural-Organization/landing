import type { Metadata } from "next";
import UpdatesPage from "@/components/home/UpdatesPage";
import { hasLocale } from "@/i18n/config";
import { DICTS } from "@/i18n/dicts";
import { alternates } from "@/i18n/meta";

export async function generateMetadata({ params }: PageProps<"/[lang]/updates">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = DICTS[lang].meta;
  return { title: t.updatesTitle, description: t.updatesDescription, alternates: alternates(lang, "/updates") };
}

export default function Page() {
  return <UpdatesPage />;
}
