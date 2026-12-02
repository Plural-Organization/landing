"use client";

import { useEffect, useState, type AnchorHTMLAttributes } from "react";
import { track, type CtaLocation } from "../lib/analytics";
import { withCampaign } from "../lib/campaign";
import { WEB_CLIENT } from "../data/site";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  cta: "open_web" | "github" | "docs";
  location: CtaLocation;
};

// A plain link that records which call to action was used and where. The link to the web client also carries the
// visit's campaign tags, so the web client's first page view knows the channel. It is added after hydration: the
// server cannot know the tags, and the plain address works without them.
export default function CtaLink({ href, cta, location, onClick, ...rest }: Props) {
  const [target, setTarget] = useState(href);
  useEffect(() => {
    if (href === WEB_CLIENT) setTarget(withCampaign(href));
  }, [href]);
  return (
    <a
      href={target}
      onClick={(event) => {
        track("cta_clicked", { cta, location });
        onClick?.(event);
      }}
      {...rest}
    />
  );
}
