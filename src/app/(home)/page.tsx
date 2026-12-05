import Header from "@/components/home/Header";
import Pricing from "@/components/home/Pricing";
import { Agents, Closing, Faq, Features, Footer, Hero, HowItWorks } from "@/components/home/Sections";

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Agents />
        <Features />
        <HowItWorks />
        <Pricing />
        <Faq />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
