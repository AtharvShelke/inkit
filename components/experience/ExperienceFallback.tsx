'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, ArrowDown } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { HeroOrbitFallback } from '@/components/brand/HeroOrbitFallback';
import { CAPABILITY_FAMILIES } from '@/data/capabilityFamilies';
import { ACCREDITATIONS, VENDOR_STATUS_NOTE } from '@/data/accreditations';
import { CLIENTS_ROW_1, CLIENTS_ROW_2 } from '@/data/clients';
import { PACKAGED_SOLUTIONS } from '@/data/packagedSolutions';
import { productsData } from '@/data/products';
import { TESTIMONIALS } from '@/data/testimonials';
import siteConfig from '@/data/cms/site-config.json';
import { GlobalOfficesMap } from '@/components/GlobalOfficesMap';
import { IndustriesExplorer } from '@/components/IndustriesExplorer';
import type { HomepagePayload, ServiceDTO } from '@/lib/cms-types';
import type { ReactNode } from 'react';

function Action({ href, children, secondary = false }: { href: string; children: ReactNode; secondary?: boolean }) {
  return <Link href={href} className={secondary ? 'enterprise-action secondary' : 'enterprise-action'}>{children}<ArrowUpRight size={18} aria-hidden="true" /></Link>;
}

function ContentImage({ src, sizes }: { src: string; sizes: string }) {
  if (src.startsWith('/')) return <Image src={src} alt="" fill sizes={sizes} />;
  // Uploaded CMS assets can use an external media origin.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt="" width={640} height={360} loading="lazy" />;
}

function CapabilityExplorer({ services }: { services: ServiceDTO[] }) {
  const [selected, setSelected] = useState(CAPABILITY_FAMILIES[0].id);
  const reduced = useReducedMotion();
  useEffect(() => {
    const selectFamily = (event: Event) => {
      const familyId = (event as CustomEvent<string>).detail;
      if (CAPABILITY_FAMILIES.some((item) => item.id === familyId)) {
        setSelected(familyId);
        document.getElementById('what-we-do')?.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' });
        document.getElementById('what-we-do')?.focus({ preventScroll: true });
      }
    };
    window.addEventListener('inkit-select-capability', selectFamily);
    return () => window.removeEventListener('inkit-select-capability', selectFamily);
  }, [reduced]);
  const family = CAPABILITY_FAMILIES.find((item) => item.id === selected) || CAPABILITY_FAMILIES[0];
  const liveServices = services.filter((service) => service.familyId === selected);
  const items = liveServices.length
    ? liveServices.map((service) => ({ name: service.title, description: service.shortDescription, href: '/services/' + service.slug }))
    : family.services;
  return (
    <div className="enterprise-ecosystem">
      <div className="ecosystem-network" aria-label="Select a connected capability">
        <div className="ecosystem-core">
          <Image src="/brand/ink-fingerprint-mark.svg" alt="" width={68} height={68} />
          <span>Connected<br />enterprise</span>
        </div>
        <div className="ecosystem-lines" aria-hidden="true" />
        {CAPABILITY_FAMILIES.map((item) => (
          <button key={item.id} type="button" aria-pressed={selected === item.id} onClick={() => setSelected(item.id)}>
            <span>{item.name}</span><ArrowRight size={16} aria-hidden="true" />
          </button>
        ))}
      </div>
      <motion.div key={selected} className="ecosystem-detail" initial={reduced ? false : { opacity: 0.7, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
        <h3>{family.name}</h3>
        <p>Explore the technologies and services that connect this part of your enterprise.</p>
        <ul>
          {items.map((item) => (
            <li key={item.name}><Link href={item.href}><span><strong>{item.name}</strong><small>{item.description}</small></span><ArrowUpRight size={16} aria-hidden="true" /></Link></li>
          ))}
        </ul>
        <Link className="enterprise-text-link" href="/services">View full service catalogue <ArrowRight size={16} /></Link>
      </motion.div>
    </div>
  );
}

export function ExperienceFallback({ initialData, heroScene }: { initialData?: HomepagePayload; heroScene?: ReactNode }) {
  const testimonials = initialData?.testimonials?.length ? initialData.testimonials : TESTIMONIALS;
  const cases = initialData?.caseStudies || [];
  const posts = initialData?.blogPosts || [];
  return (
    <div id="imprint-experience" className="enterprise-home">
      <section id="hero" className="enterprise-hero" aria-labelledby="home-title">
        <div className="enterprise-hero-art">
          <div className="enterprise-static-orbit"><HeroOrbitFallback /></div>
          {heroScene}
        </div>
        <div className="enterprise-shell hero-content">
          <div className="hero-copy">
            <p className="enterprise-kicker">Enterprise technology · Global delivery</p>
            <h1 id="home-title">Engineering the<br className="hidden lg:block" /> future of <em>enterprise.</em></h1>
            <p className="hero-description">Transform complex business challenges into intelligent, connected digital solutions with SAP, cloud, enterprise applications and AI.</p>
            <div className="enterprise-actions">
              <Action href="/contact-us?mode=consultation">Let’s talk</Action>
              <Action href="/services" secondary>Explore solutions</Action>
            </div>
          </div>
          <a className="enterprise-scroll" href="#trust"><ArrowDown size={18} /> Discover INK</a>
        </div>
      </section>

      <section id="trust" className="enterprise-proof-band">
        <div className="enterprise-shell">
          <div className="enterprise-trust-head"><p className="enterprise-kicker">Trusted enterprise delivery</p><Link className="enterprise-text-link" href="/about-us">About INK <ArrowRight size={16} /></Link></div>
          <div className="enterprise-partners">
            {ACCREDITATIONS.map((item) => (
              <a key={item.id} href={item.destinationUrl} target="_blank" rel="noreferrer">
                <Image src={item.badgeSrc} alt={item.badgeAlt} width={item.badgeWidth} height={item.badgeHeight} />
                <span>{item.factLine}</span>
              </a>
            ))}
          </div>
          <p className="enterprise-vendor-note">{VENDOR_STATUS_NOTE.text}</p>
        </div>
      </section>

      <section id="about" className="enterprise-section enterprise-shell">
        <div className="enterprise-split">
          <div><p className="enterprise-kicker">Imprint your future</p><h2>Built for the complexity of real business.</h2></div>
          <div className="enterprise-copy"><p>Founded in Melbourne in 2014, INK IT Solutions specialises in cloud and enterprise applications, with a focus on SAP and Oracle. We bring business and technology expertise together across the transformation lifecycle.</p><Link className="enterprise-text-link" href="/our-story">Discover our story <ArrowRight size={18} /></Link></div>
        </div>
        <div className="enterprise-metrics">{siteConfig.verifiedStats.map((stat) => <div key={stat.label}><strong>{stat.value}{stat.suffix}</strong><span>{stat.label}</span></div>)}</div>
        <h3 className="enterprise-kicker">Working with enterprise leaders</h3>
        <div className="enterprise-client-logos">{[...CLIENTS_ROW_1, ...CLIENTS_ROW_2].map((client) => <div key={client.id}>{client.logoSrc ? <Image src={client.logoSrc} alt={client.name} width={128} height={64} /> : <span>{client.name}</span>}</div>)}</div>
      </section>

      <section id="what-we-do" tabIndex={-1} className="enterprise-section enterprise-ecosystem-section">
        <div className="enterprise-shell">
          <div className="enterprise-split"><div><p className="enterprise-kicker">Connected capabilities</p><h2>Every part of your enterprise. In sync.</h2></div><div className="enterprise-copy"><p>From core operations to customer experiences, connect the applications, data and processes that move your business forward.</p></div></div>
          <CapabilityExplorer services={initialData?.services || []} />
        </div>
      </section>

      <section id="solutions" className="enterprise-innovation">
        <div className="enterprise-shell enterprise-section">
          <div className="enterprise-split"><div><p className="enterprise-kicker">Intelligence in action</p><h2>Make AI part of the way you work.</h2></div><div className="enterprise-copy"><p>Explore SAP Business AI and Joule alongside INK’s own conversational technology. Embed intelligence within enterprise workflows and connect information with the people who use it.</p><Action href="/services/sap-joule-service">Explore SAP Joule</Action></div></div>
          <div className="enterprise-product-list">
            {productsData.map((product) => <Link key={product.id} href={'/products/' + product.id}><div><p className="enterprise-kicker">{product.badge}</p><h3>{product.name}</h3><p>{product.tagline}</p></div><ArrowUpRight size={28} /></Link>)}
          </div>
          <div className="enterprise-package-list">{PACKAGED_SOLUTIONS.map((pkg) => <Link key={pkg.slug} href={'/services/' + pkg.relatedServiceSlug}><span>{pkg.name}</span><ArrowUpRight size={17} /></Link>)}</div>
        </div>
      </section>

      <section className="enterprise-section enterprise-shell enterprise-delivery">
        <div className="enterprise-split"><div><p className="enterprise-kicker">How we deliver</p><h2>From strategy to sustained value.</h2></div><div className="enterprise-copy"><p>Work with specialists who connect enterprise architecture, implementation and ongoing support.</p><Link href="/services" className="enterprise-text-link">Explore our services <ArrowRight size={18} /></Link></div></div>
        <div className="enterprise-delivery-principles">{siteConfig.whyChooseUs.map((item) => <div key={item.title}><h3>{item.title}</h3><p>{item.detail}</p></div>)}</div>
        {initialData?.sapActivateStages?.length ? <div className="enterprise-delivery-process"><h3>SAP Activate delivery methodology</h3><ol>{initialData.sapActivateStages.map((stage) => <li key={stage.step}><strong>{stage.phase}</strong><p>{stage.description}</p></li>)}</ol></div> : null}
      </section>
      <section className="enterprise-section enterprise-shell"><IndustriesExplorer /></section>

      <section id="proof" className="enterprise-section enterprise-shell enterprise-outcomes">
        <div className="enterprise-split"><div><p className="enterprise-kicker">Client transformations</p><h2>Real challenges.<br />Proven outcomes.</h2></div><div className="enterprise-copy"><p>See how INK helps enterprise customers solve critical problems and sustain long-term transformation.</p><Action href="/case-study" secondary>All case studies</Action></div></div>
        <div className="enterprise-case-list">{cases.slice(0, 3).map((study) => <Link key={study.id} href={'/case-study/' + study.slug} className="enterprise-case"><div className="enterprise-case-image">{(study.thumbnailImage || study.mainImage) ? <ContentImage src={study.thumbnailImage || study.mainImage || ""} sizes="(max-width: 700px) 100vw, 40vw" /> : <Image src="/brand/ink-fingerprint-mark.svg" alt="" width={100} height={100} />}</div><div><p className="enterprise-kicker">{study.industry || study.category}</p><h3>{study.title}</h3>{study.outcome && <p className="enterprise-case-outcome">{study.outcome}</p>}<span className="enterprise-text-link">Read case study <ArrowUpRight size={17} /></span></div></Link>)}</div>
        <div className="enterprise-quotes">{testimonials.map((item) => <figure key={item.id}><blockquote>“{item.quote}”</blockquote><figcaption><strong>{item.client}</strong><span>{item.role}</span></figcaption></figure>)}</div>
      </section>

      <section id="global-presence" className="enterprise-section enterprise-ecosystem-section"><div className="enterprise-shell"><div className="enterprise-split"><div><p className="enterprise-kicker">Global presence</p><h2>Local understanding. Global expertise.</h2></div><div className="enterprise-copy"><p>Our Melbourne headquarters and international delivery teams support transformation across regions.</p><Link className="enterprise-text-link" href="/gcc">Explore global delivery <ArrowRight size={18} /></Link></div></div><GlobalOfficesMap /></div></section>

      {posts.length > 0 && <section className="enterprise-section enterprise-shell"><div className="enterprise-split"><div><p className="enterprise-kicker">Insights</p><h2>Ideas shaping enterprise technology.</h2></div><div className="enterprise-copy"><Action href="/blog" secondary>Explore insights</Action></div></div><div className="enterprise-insights">{posts.slice(0, 3).map((post) => <Link key={post.id} href={'/blog/' + post.slug}>{post.thumbnailImage && <div className="enterprise-insight-image"><ContentImage src={post.thumbnailImage} sizes="(max-width: 700px) 100vw, 33vw" /></div>}<p className="enterprise-kicker">{post.categoryName || 'Insights'}</p><h3>{post.title}</h3><span className="enterprise-text-link">Read article <ArrowUpRight size={16} /></span></Link>)}</div></section>}

      <section id="consultation" className="enterprise-section enterprise-close"><div className="enterprise-shell enterprise-split"><div><p className="enterprise-kicker">Start a conversation</p><h2>Let’s build what comes next.</h2></div><div className="enterprise-copy"><p>Talk with our enterprise specialists about your business priorities, transformation roadmap and technology landscape.</p><Action href="/contact-us?mode=consultation">Book a consultation</Action></div></div></section>
    </div>
  );
}
