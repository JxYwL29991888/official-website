"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";
import ContactForm from "@/components/ContactForm";

/* ───────── replace these with your own images anytime ───────── */
const HERO_BG =
  "https://images.unsplash.com/photo-1606964212858-c215029db704?w=1920&q=80";
const GALLERY = [
  {
    src: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80",
    label: "Factory Floor",
  },
  {
    src: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80",
    label: "Quality Inspection",
  },
  {
    src: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=800&q=80",
    label: "Port & Logistics",
  },
  {
    src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80",
    label: "Heze Office",
  },
];

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Industries", href: "#industries" },
  { label: "Contact", href: "#contact" },
];

const services = [
  {
    num: "01",
    title: "Product Sourcing",
    desc: "We locate and vet manufacturers across China for your exact specifications — from electronics to bespoke crafts. You get competitive quotes from pre-qualified suppliers, not random factories.",
  },
  {
    num: "02",
    title: "Supplier Verification",
    desc: "On-site factory audits, compliance checks, and quality-control inspections before you commit. We verify certifications, production capacity, and export licenses so you never walk in blind.",
  },
  {
    num: "03",
    title: "Logistics & Shipping",
    desc: "Full freight-forwarding, customs clearance, and door-to-door delivery management. We handle FCL, LCL, air freight, and warehousing so your goods move on time and on budget.",
  },
];

const industries = [
  {
    title: "Electronics & OEM",
    desc: "Consumer electronics, PCB assembly, IoT devices, wearables, and white-label manufacturing with full custom tooling support.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    title: "Consumer Goods",
    desc: "Housewares, kitchenware, textiles, furniture, gifts, crafts, and promotional merchandise — designed or sourced to your market's standards.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
  },
  {
    title: "Industrial Supplies",
    desc: "Machinery parts, raw materials, tooling, MRO supplies, and custom metal fabrication — sourced from ISO-certified facilities with full traceability.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
];

/* ───────── hero geometric art ───────── */
function HeroDecorations() {
  return (
    <>
      {/* large ambient orbs */}
      <div className="absolute top-0 left-[10%] w-[500px] h-[500px] rounded-full bg-accent/[0.07] blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-[5%] w-[600px] h-[600px] rounded-full bg-accent/[0.05] blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-accent/[0.03] blur-[150px] pointer-events-none" />

      {/* large concentric rings — top right */}
      <svg
        className="absolute top-[12%] right-[6%] w-64 h-64 md:w-80 md:h-80 text-slate-200 pointer-events-none"
        viewBox="0 0 200 200"
        fill="none"
      >
        <circle cx="100" cy="100" r="95" stroke="currentColor" strokeWidth="0.4" />
        <circle cx="100" cy="100" r="75" stroke="currentColor" strokeWidth="0.4" />
        <circle cx="100" cy="100" r="55" stroke="currentColor" strokeWidth="0.6" />
        <circle cx="100" cy="100" r="35" stroke="currentColor" strokeWidth="0.3" strokeDasharray="4 4" />
        <line x1="5" y1="100" x2="195" y2="100" stroke="currentColor" strokeWidth="0.2" />
        <line x1="100" y1="5" x2="100" y2="195" stroke="currentColor" strokeWidth="0.2" />
      </svg>

      {/* diamond cluster — bottom left */}
      <svg
        className="absolute bottom-[18%] left-[5%] w-48 h-48 md:w-56 md:h-56 text-accent/[0.12] pointer-events-none"
        viewBox="0 0 160 160"
        fill="none"
      >
        <rect x="30" y="30" width="100" height="100" stroke="currentColor" strokeWidth="0.7" transform="rotate(45 80 80)" />
        <rect x="50" y="50" width="60" height="60" stroke="currentColor" strokeWidth="0.7" transform="rotate(45 80 80)" />
        <rect x="68" y="68" width="24" height="24" stroke="currentColor" strokeWidth="1" transform="rotate(45 80 80)" fill="currentColor" opacity="0.3" />
        <line x1="80" y1="5" x2="80" y2="155" stroke="currentColor" strokeWidth="0.2" />
        <line x1="5" y1="80" x2="155" y2="80" stroke="currentColor" strokeWidth="0.2" />
      </svg>

      {/* sweeping arc lines */}
      <svg
        className="absolute top-[30%] left-0 w-full h-64 pointer-events-none hidden lg:block"
        viewBox="0 0 1440 200"
        fill="none"
        preserveAspectRatio="none"
      >
        <path d="M0 100 Q360 20 720 100 T1440 100" stroke="#0f172a" strokeWidth="0.3" opacity="0.06" />
        <path d="M0 130 Q360 50 720 130 T1440 130" stroke="#0f172a" strokeWidth="0.2" opacity="0.04" />
        <path d="M0 70 Q360 -10 720 70 T1440 70" stroke="#0f172a" strokeWidth="0.2" opacity="0.04" />
      </svg>

      {/* gold accent lines — diagonal */}
      <svg
        className="absolute top-[25%] right-[15%] w-32 h-32 pointer-events-none hidden md:block"
        viewBox="0 0 100 100"
        fill="none"
      >
        <line x1="0" y1="0" x2="100" y2="100" stroke="currentColor" strokeWidth="0.5" className="text-accent/25" />
        <line x1="0" y1="20" x2="80" y2="100" stroke="currentColor" strokeWidth="0.3" className="text-accent/15" />
        <line x1="20" y1="0" x2="100" y2="80" stroke="currentColor" strokeWidth="0.3" className="text-accent/15" />
      </svg>
    </>
  );
}

export default function HomePage() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [heroImgLoaded, setHeroImgLoaded] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* ========== NAVBAR ========== */}
      <nav
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? "glass shadow-[0_1px_0_rgba(0,0,0,0.04)]"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 flex items-center justify-between h-16 md:h-18">
          <a href="#" className="flex items-center gap-2.5">
            <Image
              src="/enterprise-logo.svg"
              alt="Shengsuan Electronic Technology"
              width={36}
              height={36}
              className="w-9 h-9"
            />
            <span className="text-slate-900 font-display text-sm tracking-wide leading-tight">
              Shengsuan Electronic
              <br />
              Technology (Heze) Co., Ltd.
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((l) => (
              <a key={l.label} href={l.href} className="text-sm text-muted hover:text-slate-900 transition-colors duration-200">
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              className="text-sm bg-accent hover:bg-accent-light text-white font-medium px-5 py-2 rounded-lg transition-all duration-300"
            >
              Start Sourcing
            </a>
          </div>

          <button
            className="md:hidden text-slate-900 p-1"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              {mobileOpen ? (
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        <div className={`md:hidden overflow-hidden transition-all duration-400 ${mobileOpen ? "max-h-64 pb-4" : "max-h-0"}`}>
          <div className="glass mx-4 rounded-xl px-5 py-4 space-y-3">
            {navLinks.map((l) => (
              <a key={l.label} href={l.href} onClick={() => setMobileOpen(false)} className="block text-sm text-muted hover:text-slate-900 transition-colors">
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="block text-center text-sm bg-accent hover:bg-accent-light text-white font-medium px-5 py-2.5 rounded-lg transition-all"
            >
              Start Sourcing
            </a>
          </div>
        </div>
      </nav>

      {/* ========== HERO ========== */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* hero background image */}
        <div className="absolute inset-0">
          <Image
            src={HERO_BG}
            alt=""
            fill
            unoptimized
            priority
            className={`object-cover transition-opacity duration-1000 ${heroImgLoaded ? "opacity-70" : "opacity-0"}`}
            onLoad={() => setHeroImgLoaded(true)}
          />
          {/* subtle dark scrim for depth */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.10),transparent_60%)]" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#f8fafc]/80 via-transparent to-[#f8fafc]/70" />
        </div>

        {/* large radial gradient glows */}
        <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[900px] h-[700px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.08),transparent_70%)] pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[500px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.04),transparent_70%)] pointer-events-none" />

        {/* dot grid */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "radial-gradient(rgba(0,0,0,0.08) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        <HeroDecorations />

        <div className="relative z-10 mx-auto max-w-4xl px-6 pt-20 text-center">
          <div className="glass rounded-2xl px-6 py-10 md:px-12 md:py-14 shadow-lg">
          <div className="animate-fade-in">
            <span className="inline-block text-xs tracking-[0.2em] uppercase text-accent mb-5 font-medium">
              China Sourcing &amp; Supply Chain — Shengsuan Electronic Technology (Heze) Co., Ltd.
            </span>
          </div>

          <h1 className="animate-fade-up animation-delay-200 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display text-slate-900 leading-[1.08] tracking-tight mb-6">
            Your bridge to{" "}
            <span className="text-blue-gradient">premium Chinese manufacturing</span>
          </h1>

          <p className="animate-fade-up animation-delay-400 text-base sm:text-lg text-muted max-w-2xl mx-auto leading-relaxed mb-10">
            We help global brands and entrepreneurs source, verify, and ship quality products from China —
            acting as your dedicated procurement team on the ground, without the overhead.
          </p>

          <div className="animate-fade-up animation-delay-600 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#contact"
              className="w-full sm:w-auto bg-accent hover:bg-accent-light text-white font-semibold px-8 py-3.5 rounded-lg transition-all duration-300 text-sm tracking-wide"
            >
              Get a Free Quote
            </a>
            <a
              href="#services"
              className="w-full sm:w-auto border border-slate-200 hover:border-slate-400 text-slate-900 px-8 py-3.5 rounded-lg transition-all duration-300 text-sm"
            >
              Explore Services
            </a>
          </div>

          <div className="animate-fade-up animation-delay-800 mt-16 md:mt-20 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-xs text-muted">
            <span>500+ Verified Suppliers</span>
            <span className="hidden sm:inline text-slate-200">|</span>
            <span>12+ Years in Heze</span>
            <span className="hidden sm:inline text-slate-200">|</span>
            <span>End-to-End Logistics</span>
          </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-5 h-5 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* ========== SERVICES ========== */}
      <section id="services" className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <ScrollReveal>
            <span className="text-xs tracking-[0.2em] uppercase text-accent font-medium">What We Do</span>
            <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-display text-slate-900 tracking-tight">
              End-to-end sourcing,{" "}
              <span className="text-muted">simplified</span>
            </h2>
          </ScrollReveal>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <ScrollReveal key={s.num} delay={i * 150}>
                <div className="group glass rounded-2xl p-8 md:p-10 h-full transition-all duration-500 hover:border-slate-200 hover:bg-slate-100">
                  <span className="text-5xl font-display text-slate-300 group-hover:text-accent/30 transition-colors duration-500">
                    {s.num}
                  </span>
                  <h3 className="mt-4 text-xl font-display text-slate-900">{s.title}</h3>
                  <p className="mt-3 text-sm text-muted leading-relaxed">{s.desc}</p>
                  <div className="mt-6 w-8 h-px bg-slate-200 group-hover:w-12 group-hover:bg-accent/40 transition-all duration-500" />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========== VISUAL SHOWCASE ========== */}
      <section className="relative overflow-hidden">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {GALLERY.map((img, i) => (
            <div key={img.label} className="relative aspect-[4/3] overflow-hidden group">
              <Image
                src={img.src}
                alt={img.label}
                fill
                unoptimized
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* dark overlay */}
              <div className="absolute inset-0 bg-slate-900/50 group-hover:bg-slate-900/30 transition-colors duration-500" />
              {/* label */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <span className="text-xs tracking-[0.15em] uppercase text-slate-600 font-medium">
                  {img.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========== INDUSTRIES ========== */}
      <section id="industries" className="py-24 md:py-32 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6">
          <ScrollReveal>
            <span className="text-xs tracking-[0.2em] uppercase text-accent font-medium">Industries</span>
            <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-display text-slate-900 tracking-tight max-w-2xl">
              Deep expertise across{" "}
              <span className="text-blue-gradient">key verticals</span>
            </h2>
          </ScrollReveal>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            {industries.map((ind, i) => (
              <ScrollReveal key={ind.title} delay={i * 150}>
                <div className="group relative glass rounded-2xl p-8 md:p-10 h-full transition-all duration-500 hover:border-slate-200 hover:bg-slate-100 overflow-hidden">
                  <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-accent/0 group-hover:bg-accent/[0.03] transition-all duration-700 blur-2xl" />
                  <div className="relative z-10">
                    <div className="w-14 h-14 rounded-xl bg-accent/8 flex items-center justify-center text-accent mb-6 group-hover:bg-accent/12 transition-colors duration-500">
                      {ind.icon}
                    </div>
                    <h3 className="text-xl font-display text-slate-900">{ind.title}</h3>
                    <p className="mt-3 text-sm text-muted leading-relaxed">{ind.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={300}>
            <p className="mt-10 text-center text-xs text-muted">
              Also serving: Electronic Components &middot; Auto Parts &middot; Industrial Machinery &middot; Personal Mobility &middot; And more
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ========== HOW WE WORK ========== */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <ScrollReveal>
            <span className="text-xs tracking-[0.2em] uppercase text-accent font-medium">Process</span>
            <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-display text-slate-900 tracking-tight">
              How we <span className="text-muted">work</span>
            </h2>
          </ScrollReveal>

          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: "01", title: "You Brief Us", desc: "Share your product specs, target price, and volume. We analyse requirements and build a sourcing plan." },
              { step: "02", title: "We Source & Vet", desc: "We tap our supplier network, shortlist factories, and run on-site verification before you see a single quote." },
              { step: "03", title: "Sample & Approve", desc: "You receive samples and inspection reports. We iterate until the product matches your standard." },
              { step: "04", title: "Produce & Ship", desc: "We oversee production, run QC, and manage freight — keeping you updated at every milestone." },
            ].map((item, i) => (
              <ScrollReveal key={item.step} delay={i * 120}>
                <div className="relative pl-8 border-l border-slate-200 py-2">
                  <span className="absolute -left-[5px] top-3 w-2.5 h-2.5 rounded-full bg-accent/60" />
                  <span className="text-xs text-accent font-mono tracking-widest">{item.step}</span>
                  <h3 className="mt-2 text-lg font-display text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CONTACT ========== */}
      <section id="contact" className="py-24 md:py-32 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            <div className="flex flex-col justify-center">
              <ScrollReveal>
                <span className="text-xs tracking-[0.2em] uppercase text-accent font-medium">Contact</span>
                <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-display text-slate-900 tracking-tight">
                  Let&apos;s talk about{" "}
                  <span className="text-blue-gradient">your project</span>
                </h2>
                <p className="mt-6 text-muted leading-relaxed max-w-md">
                  Whether you need a one-off batch or a long-term manufacturing partner, tell us what you&apos;re looking for. We&apos;ll respond with a tailored proposal within 24 hours.
                </p>

                <div className="mt-10 space-y-5">
                  {[
                    { label: "Email", value: "xu@swjkautoparts.com" },
                    { label: "Phone", value: "86+ 19157340911" },
                    { label: "Office", value: "Heze, Shandong, China" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-4">
                      <span className="text-xs text-accent font-mono w-14">{item.label}</span>
                      <span className="text-sm text-slate-600">{item.value}</span>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>

            <ScrollReveal delay={200}>
              <ContactForm />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ========== FOOTER ========== */}
      <footer className="border-t border-slate-100 py-8">
        <div className="mx-auto max-w-7xl px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-xs text-muted">
            &copy; {new Date().getFullYear()} Shengsuan Electronic Technology (Heze) Co., Ltd. All rights reserved.
          </span>
          <span className="text-xs text-slate-300">Heze, Shandong &middot; China</span>
        </div>
      </footer>
    </>
  );
}
