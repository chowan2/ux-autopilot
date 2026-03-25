import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Partners from "./components/Partners";
import WhatIsAMind from "./components/WhatIsAMind";
import HowItWorks from "./components/HowItWorks";
import UseCases from "./components/UseCases";
import TelegramCTA from "./components/TelegramCTA";
import GetStarted from "./components/GetStarted";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Partners />
        <WhatIsAMind />
        <HowItWorks />
        <UseCases />
        <TelegramCTA />
        <GetStarted />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
