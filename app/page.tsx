import { ArchitecturalHero } from '@/components/ArchitecturalHero';
import { WhatWeDoRail } from '@/components/WhatWeDoRail';
import { WhyChooseUs } from '@/components/WhyChooseUs';
import { KineticAboutOverview } from '@/components/KineticAboutOverview';
import { ArchitectureExplorer } from '@/components/ArchitectureExplorer';
import { ServicesExplorer } from '@/components/ServicesExplorer';
import { ProcessTimeline } from '@/components/ProcessTimeline';
import { StatsTiles } from '@/components/StatsTiles';
import { ClientLogoWall } from '@/components/ClientLogoWall';
import { TestimonialSlider } from '@/components/TestimonialSlider';
import { CaseStudiesShowcase } from '@/components/CaseStudiesShowcase';
import { ChatInkSimulator } from '@/components/ChatInkSimulator';
import { RoiCalculator } from '@/components/RoiCalculator';
import { ConsultationSection } from '@/components/ConsultationSection';
import { 
  Scene, 
  InkWipe,
  BlobPortal 
} from '@/components/motion';

export default function HomePage() {
  return (
    <div className="relative bg-[#050B17] text-[#F4F7FA]">
        {/* ============================================================
            SCENE 1: ARCHITECTURAL HERO (Continuous Deep Space Canvas)
            ============================================================ */}
        <Scene theme="dark" id="scene-hero" title="Enterprise Core & Verification">
          <ArchitecturalHero />
        </Scene>

        {/* T1: INK WAVE WIPE (Hero Deep Space -> Spatial Environment) */}
        <InkWipe from="dark" to="forest" variant="a" id="wipe-hero-whatwedo" />

        {/* ============================================================
            SCENE 2: DISCOVER WHAT WE DO (Spatial Environment, Pinned Rail T3)
            ============================================================ */}
        <Scene theme="dark" id="scene-what-we-do" title="Discover What We Do">
          <WhatWeDoRail />
        </Scene>

        {/* T1: INK WAVE WIPE (Spatial Transition) */}
        <InkWipe from="forest" to="light" variant="b" id="wipe-whatwedo-whyus" />

        {/* ============================================================
            SCENE 3: WHY CHOOSE US (Midnight Spatial Bento & Proof)
            ============================================================ */}
        <Scene theme="dark" id="scene-why-us" title="Why Choose Us">
          <WhyChooseUs />
        </Scene>

        {/* ============================================================
            SCENE 4: PHILOSOPHY & KINETIC OVERVIEW (Spatial Environment via T2 BlobPortal)
            ============================================================ */}
        <BlobPortal origin="75% 50%" blobColor="#22A9A2" id="portal-about">
          <Scene theme="dark" id="scene-about" title="Philosophy & Approach">
            <KineticAboutOverview />
          </Scene>
        </BlobPortal>

        {/* T1: INK WAVE WIPE (Spatial Transition into Architecture) */}
        <InkWipe from="forest" to="dark" variant="c" id="wipe-about-architecture" />

        {/* ============================================================
            SCENE 4 (FLAGSHIP): ARCHITECTURE EXPLORER (Dark 950 Scene)
            ============================================================ */}
        <ArchitectureExplorer />

        {/* ============================================================
            CAPABILITIES & PROTOCOL (Dark Scene)
            ============================================================ */}
        <Scene theme="dark" id="scene-services" title="Capabilities & Protocol">
          <ServicesExplorer />
          <ProcessTimeline />
        </Scene>

        {/* T1: INK WAVE WIPE (Spatial Transition) */}
        <InkWipe from="dark" to="cream" variant="c" id="wipe-services-proof" />

        {/* ============================================================
            SCENE 5: VERIFIED ENTERPRISE PROOF (Midnight Deep Surface)
            ============================================================ */}
        <Scene theme="dark" id="scene-proof" title="Verified Enterprise Proof">
          <div className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16 lg:space-y-20">
            {/* 1. STATS TILES (Count-up T5 + Enterprise Proof) */}
            <StatsTiles />

            {/* 2. CLIENT LOGO WALL (2-Row Opposing Marquee) */}
            <ClientLogoWall />

            {/* 3. TESTIMONIAL SLIDER (Autoplay 6s, Verifiable Quotes) */}
            <TestimonialSlider />
          </div>
        </Scene>

        {/* T1: INK WAVE WIPE (Spatial Transition) */}
        <InkWipe from="cream" to="light" variant="a" id="wipe-proof-cases" />

        {/* ============================================================
            SCENE 6: CASE STUDIES (Midnight Editorial Glass Cards)
            ============================================================ */}
        <Scene theme="dark" id="scene-cases" title="Transformation Dossiers">
          <CaseStudiesShowcase />
        </Scene>

        {/* T1: INK WAVE WIPE (Spatial Transition) */}
        <InkWipe from="light" to="forest" variant="b" id="wipe-cases-roi" />

        {/* ============================================================
            SCENE 7: ROI CALCULATOR & CHATINK LABS (Spatial Deep Surface)
            ============================================================ */}
        <Scene theme="dark" id="scene-roi" title="ROI & Innovation Labs">
          <div className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 sm:space-y-16">
            <RoiCalculator />
            <ChatInkSimulator />
          </div>
        </Scene>

        {/* T1: INK WAVE WIPE (Spatial Transition) */}
        <InkWipe from="forest" to="light" variant="c" id="wipe-roi-consultation" />

        {/* ============================================================
            SCENE 8: EXECUTIVE CONSULTATION & CTA (Spatial Deep Glass)
            ============================================================ */}
        <Scene theme="dark" id="scene-consultation" title="Consultation & Advisory">
          <ConsultationSection />
        </Scene>

      </div>
  );
}
