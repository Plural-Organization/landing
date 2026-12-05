import { buttonVariants } from "@heroui/styles";
import type { AnchorHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "tertiary" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";
type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant; size?: Size };

// The classes of a HeroUI Button, for an <a>.
export function buttonClass(variant: Variant = "primary", size: Size = "md"): string {
  return `${buttonVariants({ variant, size })} no-underline`;
}

// A real <a> that looks like a HeroUI Button: navigation stays a link for crawlers, middle-click and screen readers.
export default function ButtonLink({ variant = "primary", size = "md", className = "", ...rest }: Props) {
  return <a className={`${buttonClass(variant, size)} ${className}`} {...rest} />;
}
