import React from "react";
import Hero from "../components/sections/Hero";
import TrustBar from "../components/sections/TrustBar";
import WhatIDo from "../components/sections/WhatIDo";
import Showreel from "../components/sections/Showreel";
import PortfolioPreview from "../components/sections/PortfolioPreview";
import Results from "../components/sections/Results";
import CurrentRole from "../components/sections/CurrentRole";
import Testimonials from "../components/sections/Testimonials";
import Pricing from "../components/sections/Pricing";
import Contact from "../components/sections/Contact";

export default function Home() {
  return (
    <main className="relative">
      <Hero />
      <TrustBar />
      <WhatIDo />
      {/* <Showreel /> */}
      <PortfolioPreview />
      <Results />
      <CurrentRole />
      <Testimonials />
      <Pricing />
      <Contact />
    </main>
  );
}
