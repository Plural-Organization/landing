import type { Metadata } from "next";
import UpdatesPage from "@/components/home/UpdatesPage";
import { hasLocale } from "@/i18n/config";
import { DICTS } from "@/i18n/dicts";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/updates">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = DICTS[lang].meta;
  return pageMetadata(lang, "/updates", { title: t.updatesTitle, description: t.updatesDescription });
}

export default function Page() {
  return <UpdatesPage />;
}
