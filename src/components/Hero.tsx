import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { WEB_CLIENT } from "../data/site";
import HeroSlot from "../islands/HeroSlot";
import { buttonClass } from "./ButtonLink";
import CtaLink from "../islands/CtaLink";
import { DownloadButton, OtherChipLink } from "../islands/DesktopDownload";
import FirstOpen from "./FirstOpen";
import InstallCommand from "./InstallCommand";
import DitherLogo from "../islands/DitherLogo";
import YouCursor from "../islands/YouCursor";
import HeroParallax from "../islands/HeroParallax";
import Providers from "./Providers";

export default function Hero() {
  // The first screen holds only the hero and the connectors; the product frame starts below the fold.
  return (
    <section id="top" className="relative isolate -mt-[76px] flex min-h-[100dvh] flex-col overflow-hidden pt-[76px]">
      <DitherLogo />
      {/* A neutral scrim under the copy, so the dithered logo stays loud at the edges and quiet behind the words. */}
      <div aria-hidden="true" className="hero-scrim pointer-events-none absolute inset-0 -z-10" />
      <YouCursor />
      <HeroParallax />
      <div className="hero-depth--copy mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-4 py-16 text-center sm:px-6">
        <h1 className="text-[11vw] font-medium leading-[1.04] tracking-[-0.022em] sm:text-7xl md:text-[5.6rem]">
          <span className="sr-only">Multiplayer for coding agents.</span>
          <span aria-hidden="true" className="block">
            <span className="hero-slot-line">
              <span className="hero-word">Multiplayer</span>
              <HeroSlot set="providers" tilt={-8} />
              <span className="hero-word">for</span>
            </span>
            <br />
            <span className="hero-slot-line tone-2" style={{ ["--slot-delay" as string]: ".7s" }}>
              <span className="hero-word">coding</span>
              <HeroSlot set="people" tilt={6} delay={1300} />
              <span className="hero-word">agents.</span>
            </span>
          </span>
        </h1>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-foreground/75 text-pretty md:text-xl">
          Your agent&apos;s context <mark className="hero-mark">lives with one person</mark>. Plural puts the team in{" "}
          <mark className="hero-mark">the same session</mark>, so nobody re-explains anything.
        </p>
        {/* On a Mac the desktop app leads. Elsewhere it is macOS-only for now, so the terminal and the browser lead. */}
        <div className="os-mac mt-10 flex w-full flex-col items-center gap-4 sm:w-auto">
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <DownloadButton location="hero" className="h-12 w-full px-7 text-base sm:w-auto" />
            <CtaLink href={WEB_CLIENT} cta="open_web" location="hero" className={`${buttonClass("tertiary", "lg")} h-12 w-full px-7 text-base sm:w-auto`}>
              Open the web client
              <ArrowRight size={17} />
            </CtaLink>
          </div>
          <p className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1 text-sm">
            <OtherChipLink location="hero" className="aside-link" />
            <a href="#install" className="aside-link">For the terminal</a>
          </p>
          <FirstOpen />
        </div>
        <div className="os-other mt-10 flex w-full max-w-xl flex-col items-center gap-3">
          <p className="text-sm text-muted">For the terminal</p>
          <InstallCommand location="hero" className="text-left" />
          <CtaLink href={WEB_CLIENT} cta="open_web" location="hero" className={`${buttonClass("tertiary", "lg")} h-12 w-full px-7 text-base sm:w-auto`}>
            Open the web client
            <ArrowRight size={17} />
          </CtaLink>
          <p className="mt-1 text-sm text-muted">Plural Code, the desktop app, is macOS for now.</p>
        </div>
      </div>
      <Providers />
    </section>
  );
}
