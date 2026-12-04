import Flows from "../v2/Flows";
import Hero from "../v2/Hero";
import Nav from "../v2/Nav";
import Pricing from "../v2/Pricing";
import { Context, Faq, FinalCta, Footer } from "../v2/Sections";

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Flows />
        <Context />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
