import Navbar from "../layout/Navbar";
import Footer from "../layout/Footer";
import Hero from "./Hero";
import HowItWorks from "./HowItWorks";
import Deadlines from "./Deadlines";
import Integrations from "./Integrations";
import Industries from "./Industries";
import Security from "./Security";
import Pricing from "./Pricing";
import Faq from "./Faq";
import Cta from "./Cta";

export default function LandingPage() {
  return (
    <div className="min-h-dvh bg-[radial-gradient(ellipse_at_100%_0%,#ccecf8_0%,transparent_30%),linear-gradient(180deg,#d9effb_0%,#f3f5fa_12%,#f8f9fc_60%,#f0def7_90%,#cbd5f8_100%)] text-[#04052e] scheme-light">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4">
        <Hero />
        <HowItWorks />
        <Deadlines />
        <Integrations />
        <Industries />
        <Security />
        <Pricing />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
