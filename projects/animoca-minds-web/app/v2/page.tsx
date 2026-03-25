import NavV2 from "./components/NavV2";
import HeroV2 from "./components/HeroV2";
import IntegrationsV2 from "./components/IntegrationsV2";
import WhatV2 from "./components/WhatV2";
import UseCasesV2 from "./components/UseCasesV2";
import HowV2 from "./components/HowV2";
import CTAv2 from "./components/CTAv2";
import FooterV2 from "./components/FooterV2";

export default function V2() {
  return (
    <main style={{ fontFamily: "'Manrope', sans-serif", background: "#F0EEE8", color: "#07090F", overflowX: "hidden" }}>
      <NavV2 />
      <HeroV2 />
      <IntegrationsV2 />
      <WhatV2 />
      <UseCasesV2 />
      <HowV2 />
      <CTAv2 />
      <FooterV2 />
    </main>
  );
}
