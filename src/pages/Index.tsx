import PageLayout from "@/components/layout/PageLayout";
import HomeHero from "@/components/sections/HomeHero";
import AwarenessSection from "@/components/sections/AwarenessSection";
import WhatAreWeTextSection from "@/components/sections/WhatAreWeTextSection";
import FocusAreasSection from "@/components/sections/FocusAreasSection";
import WorkInActionSection from "@/components/sections/WorkInActionSection";
import BePartSection from "@/components/sections/BePartSection";
import InMediaSection from "@/components/sections/InMediaSection";
import GetInTouchSection from "@/components/sections/GetInTouchSection";

const Index = () => {
  return (
    <PageLayout>
      <HomeHero />
      <div className="section-divider" />
      <AwarenessSection />
      <div className="section-divider" />
      <WhatAreWeTextSection />
      <div className="section-divider" />
      <FocusAreasSection />
      <div className="section-divider" />
      <WorkInActionSection />
      <div className="section-divider" />
      <BePartSection />
      <div className="section-divider" />
      <InMediaSection />
      <div className="section-divider" />
      <GetInTouchSection />
    </PageLayout>
  );
};

export default Index;
