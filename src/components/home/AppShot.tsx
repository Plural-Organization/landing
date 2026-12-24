import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/lime/utils";

// A capture of the app comes in both themes, the dark one under the same name in public/shots/v4/dark. The theme is set
// before the first paint and flips without a render, so both are in the page and CSS shows one. The other is lazy, and
// a lazy image that is not displayed is not downloaded.

const DIR = "/shots/v4/";

/** The capture in the dark theme; null for an older one, which was taken in one theme only. */
export const darkShot = (src: string): string | null => (src.startsWith(DIR) ? `${DIR}dark/${src.slice(DIR.length)}` : null);

export function AppShot({ src, alt, className, ...rest }: Omit<ImageProps, "src" | "loading" | "priority"> & { src: string }) {
  const dark = darkShot(src);
  if (dark === null) return <Image {...rest} src={src} alt={alt} className={className} />;
  return (
    <>
      <Image {...rest} src={src} alt={alt} loading="lazy" className={cn(className, "on-light")} />
      <Image {...rest} src={dark} alt={alt} loading="lazy" className={cn(className, "on-dark")} />
    </>
  );
}
