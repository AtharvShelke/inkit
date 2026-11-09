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
import { SceneCanvasRoot } from '@/components/three/SceneCanvasRoot';
import { 
  Scene, 
  InkWipe,
  BlobPortal 
} from '@/components/motion';

export default function HomePage() {
  return (
    <div className="relative bg-transparent text-[#18181b]">
        {/* ============================================================
            SCENE 1: ARCHITECTURAL HERO (Light Canvas)
            ============================================================ */}
        <Scene theme="light" id="scene-hero" title="Enterprise Core & Verification">
          <ArchitecturalHero />
        </Scene>

        {/* T1: INK WAVE WIPE (Light Canvas -> Forest 900) */}
        <InkWipe from="light" to="forest" variant="a" id="wipe-hero-whatwedo" />

        {/* ============================================================
            SCENE 2: DISCOVER WHAT WE DO (Forest Scene, Pinned Rail T3)
            ============================================================ */}
        <Scene theme="forest" id="scene-what-we-do" title="Discover What We Do">
          <WhatWeDoRail />
        </Scene>

        {/* T1: INK WAVE WIPE (Forest 900 -> Light Canvas) */}
        <InkWipe from="forest" to="light" variant="b" id="wipe-whatwedo-whyus" />

        {/* ============================================================
            SCENE 3: WHY CHOOSE US (Light Scene, Blob Tiles & Proof)
            ============================================================ */}
        <Scene theme="light" id="scene-why-us" title="Why Choose Us">
          <WhyChooseUs />
        </Scene>

        {/* ============================================================
            SCENE 4: PHILOSOPHY & KINETIC OVERVIEW (Forest Scene via T2 BlobPortal)
            Circular green portal expands smoothly across scroll to reveal the deep green scene
            ============================================================ */}
        <BlobPortal origin="75% 50%" blobColor="#22A9A2" id="portal-about">
          <Scene theme="forest" id="scene-about" title="Philosophy & Approach" className="bg-[#142b1e]">
            <KineticAboutOverview />
          </Scene>
        </BlobPortal>

        {/* T1: INK WAVE WIPE (Forest 900 -> Ink Dark 950)
            Appears seamlessly once the overview animation completes, transitioning into Scene 4 */}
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

        {/* T1: INK WAVE WIPE (Dark 950 -> Cream 200) */}
        <InkWipe from="dark" to="cream" variant="c" id="wipe-services-proof" />

        {/* ============================================================
            SCENE 5: VERIFIED ENTERPRISE PROOF (Cream Scene)
            ============================================================ */}
        <Scene theme="cream" id="scene-proof" title="Verified Enterprise Proof" className="bg-[#f7f5f0]">
          <section className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16 lg:space-y-20">
            {/* 1. STATS TILES (Count-up T5 + Enterprise Proof) */}
            <StatsTiles />

            {/* 2. CLIENT LOGO WALL (2-Row Opposing Marquee) */}
            <ClientLogoWall />

            {/* 3. TESTIMONIAL SLIDER (Autoplay 6s, Verifiable Quotes) */}
            <TestimonialSlider />
          </section>
        </Scene>

        {/* T1: INK WAVE WIPE (Cream 200 -> Light Canvas) */}
        <InkWipe from="cream" to="light" variant="a" id="wipe-proof-cases" />

        {/* ============================================================
            SCENE 6: CASE STUDIES (Light Scene, T7 Parallax + T6 Shared Element)
            ============================================================ */}
        <Scene theme="light" id="scene-cases" title="Transformation Dossiers">
          <CaseStudiesShowcase />
        </Scene>

        {/* T1: INK WAVE WIPE (Light Canvas -> Forest 900) */}
        <InkWipe from="light" to="forest" variant="b" id="wipe-cases-roi" />

        {/* ============================================================
            SCENE 7: ROI CALCULATOR & CHATINK LABS (Forest 900 Scene)
            ============================================================ */}
        <Scene theme="forest" id="scene-roi" title="ROI & Innovation Labs" className="bg-[#021814]">
          <div className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 sm:space-y-16">
            <RoiCalculator />
            <ChatInkSimulator />
          </div>
        </Scene>

        {/* T1: INK WAVE WIPE (Forest 900 -> Light Canvas) */}
        <InkWipe from="forest" to="light" variant="c" id="wipe-roi-consultation" />

        {/* ============================================================
            SCENE 8: EXECUTIVE CONSULTATION & CTA (Light Scene)
            ============================================================ */}
        <Scene theme="light" id="scene-consultation" title="Consultation & Advisory">
          <ConsultationSection />
        </Scene>

        {/* Global Single WebGL Canvas for 3D Moments (Hero, Architecture, CTA) */}
        <SceneCanvasRoot />
      </div>
  );
}
