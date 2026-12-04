import Footer from "../components/Footer";
import Install from "../components/Install";
import Nav from "../islands/Nav";
import Flows from "../v2/Flows";
import Hero from "../v2/Hero";
import Pricing from "../v2/Pricing";
import { Context, Faq } from "../v2/Sections";

const LINKS = [
  { href: "#rooms", label: "Product" },
  { href: "#features", label: "Features" },
  { href: "#context", label: "Context" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export default function Page() {
  return (
    <>
      <Nav links={LINKS} />
      <main>
        <Hero />
        <Flows />
        <Context />
        <Pricing />
        <Faq />
        <Install />
      </main>
      <Footer />
    </>
  );
}
