"use client";

import { buttonVariants } from "@/components/lime/ui/button";
import { useI18n } from "@/i18n/context";
import Header from "./Header";
import { DOWNLOAD } from "./links";
import { Footer } from "./Sections";

/** What an unknown address shows: a short note and the way to the home page and the download. */
export default function NotFoundPage() {
  const { t, href } = useI18n();
  const n = t.notFound;
  return (
    <div className="flex min-h-dvh flex-col">
      <Header promo={false} />
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-start justify-center gap-6 px-4 py-16 sm:px-6 sm:py-24">
        <div className="flex max-w-xl flex-col gap-3">
          <h1 className="text-3xl leading-tight font-semibold tracking-tight text-balance">{n.title}</h1>
          <p className="text-lg text-pretty text-fg-2">{n.text}</p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <a href={href("/")} className={buttonVariants({ variant: "primary", size: "lg" })}>{n.home}</a>
          <a href={href(DOWNLOAD)} className={buttonVariants({ variant: "outline", size: "lg" })}>{n.downloads}</a>
        </div>
      </main>
      <Footer />
    </div>
  );
}
