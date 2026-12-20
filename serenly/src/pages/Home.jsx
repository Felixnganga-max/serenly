import React, { useEffect } from "react";
import { initAnalytics } from "../lib/track";
import Seo from "../components/Seo";
import Hero from "../components/Hero";
import StartHere from "../components/StartHere";
import ServicesOverview from "../components/ServicesOverview";
import ITServices from "../components/ITServices";
import Websites from "../components/Websites";
import GovernmentServices from "../components/GovernmentServices";
import BusinessSystems from "../components/BusinessSystems";
import Ads from "../components/Ads";
import Printing from "../components/Printing";
import AIServices from "../components/AIServices";
import WhyMe from "../components/WhyMe";
import FinalCTA from "../components/FinalCTA";

export default function Home() {
  useEffect(() => { initAnalytics(); }, []);
  return (
    <div className="sf">
      <Seo />
      <main>
        <Hero />
        <StartHere />
        <ServicesOverview />
        <ITServices />
        <Websites />
        <GovernmentServices />
        <BusinessSystems />
        <Ads />
        <Printing />
        <AIServices />
        <WhyMe />
      </main>
      <FinalCTA />
    </div>
  );
}