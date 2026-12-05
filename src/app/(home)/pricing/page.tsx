import type { Metadata } from "next";
import PricingPage from "@/components/home/PricingPage";

export const metadata: Metadata = {
  title: "Pricing · Plural",
  description: "Free for one person and for a crew of three. Team Pro is $20 per active contributor a month. Enterprise for security reviews and scale.",
};

export default function Page() {
  return <PricingPage />;
}
