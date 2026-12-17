import type { Metadata } from "next";
import DownloadPage from "@/components/home/DownloadPage";
import { hasLocale } from "@/i18n/config";
import { DICTS } from "@/i18n/dicts";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/download">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = DICTS[lang].meta;
  return pageMetadata(lang, "/download", { title: t.downloadTitle, description: t.downloadDescription });
}

export default function Page() {
  return <DownloadPage />;
}
