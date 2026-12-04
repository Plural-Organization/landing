import Footer from "../components/Footer";
import Install from "../components/Install";
import Flows from "../v2/Flows";
import Top from "../v2/Hero";
import Pricing from "../v2/Pricing";
import { Context, Faq } from "../v2/Sections";

export default function Page() {
  return (
    <>
      <Top />
      <main>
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
