import { createFileRoute } from "@tanstack/react-router";
import heroGreen from "@/assets/hero-green.jpg";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import amazonLogo from "@/assets/Amazon.png";
import metaLogo from "@/assets/meta.png";

export const Route = createFileRoute("/")({
  component: Index,
});

const projects = [
  { tag: "Music & Entertainment", name: "Tunenova", desc: "Music discovery reimagined. Grow your fanbase across Spotify, Apple Music, and YouTube.", url: "https://www.tunenova.com/" },
   { tag: "Honest Feedback", name: "Tracla", desc: "Collect genuine customer ratings, complaints, tips, and honest reviews - with one QR code.", url: "https://www.tracla.com/" },
  { tag: "Gaming Analytics", name: "Aldora", desc: "Bridging the interpretation gap between raw metrics and actionable intelligence in gaming.", url: "#" },
   { tag: "Fintech", name: "Cashwyre", desc: "Send money, simplified. Cross-border transfers on crypto rails - faster, easier, cheaper.", url: "https://cashwyre.com/" },
  { tag: "Event Management", name: "BeThere", desc: "Manage RSVPs, collect cash gifts, sell Asoebi, and track event expenses in one place.", url: "https://bethereexperience.com/" },
  { tag: "Fashion Tech", name: "Teilorr", desc: "Helps professional tailors organize clients, track measurements, and grow their business.", url: "https://www.teilorr.com/" },
];

const services = [
  { n: "01", t: "Product Development", d: "From validated MVP to scaling product, shipped weekly." },
  { n: "02", t: "Growth Marketing", d: "Find channels that compound - content, SEO, lifecycle." },
  { n: "03", t: "UI / UX Design", d: "Interfaces that feel obvious. Systems that scale." },
  { n: "04", t: "Digital Advertising", d: "Paid acquisition that pays back - Meta, Google, TikTok." },
  { n: "05", t: "Data & Analytics", d: "Instrumentation, dashboards, and the decisions they unlock." },
  { n: "06", t: "Security & Compliance", d: "Ship with confidence - SOC2-ready foundations from day one." },
];

const process = [
  { n: "01", t: "Discover", d: "We dig into the problem, the users, and the market - then sharpen the bet worth taking." },
  { n: "02", t: "Design", d: "Flows, screens, and a system. Beautiful, intentional, and ready to build against." },
  { n: "03", t: "Build", d: "Lean engineering with weekly demos. You see progress, not just status updates." },
  { n: "04", t: "Grow", d: "Launch, measure, iterate. We help you find the channels that actually compound." },
];

const testimonials = [
  { q: "Halla built a fast and reliable app that powers our transactions perfectly. They didn't just deliver the product - they helped us grow to thousands of active users.", n: "Sunday O.", r: "Founder, Cashwyre" },
  { q: "They delivered a seamless transaction experience and helped us scale smoothly. Extremely reliable team.", n: "Kingsley", r: "CEO, Sharp Pocket" },
  { q: "Design, engineering, growth - all under one roof, and all genuinely good. Rare combo.", n: "Tunde A.", r: "Product Lead, Aldora" },
];

const stats = [
  { v: "20+", l: "Products built", s: "Innovative solutions delivered" },
  { v: "5+", l: "Industries served", s: "Diverse market expertise" },
  { v: "1M+", l: "Users reached", s: "Global impact achieved" },
  { v: "85+", l: "Countries", s: "Worldwide presence" },
];

function Nav() {
  return (
    <header className="absolute top-0 left-0 right-0 z-20">
      <div className="mx-auto max-w-7xl px-6 py-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 text-white">
          <span className="h-2 w-2 rounded-full bg-[oklch(0.65_0.18_145)] shadow-[0_0_12px_oklch(0.65_0.18_145)]" />
          <span className="font-semibold tracking-tight">HallaTech</span>
        </a>
        <nav className="hidden md:flex items-center gap-1 rounded-full border border-white/15 bg-white/5 backdrop-blur px-2 py-1.5 text-sm text-white/80">
          {["Home", "Work", "Services", "Process", "Contact"].map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="px-4 py-1.5 rounded-full hover:bg-white/10 hover:text-white transition">{l}</a>
          ))}
        </nav>
        <a href="#contact" className="group inline-flex items-center gap-1.5 rounded-full bg-primary text-primary-foreground px-4 py-2 text-sm font-medium hover:opacity-90 transition">
          Start a project
          <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative min-h-[100svh] overflow-hidden">
      <img src={heroGreen} alt="" width={1920} height={1080} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-black/80" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,oklch(0.55_0.18_145_/0.30),transparent_60%)]" />
      <Nav />
      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-44 pb-32">
        <div className="fade-up max-w-4xl">
          
          <h1 className="mt-6 font-display text-5xl md:text-7xl lg:text-[5.5rem] leading-[1.02] text-white">
            We build &amp; grow <em className="text-[oklch(0.75_0.14_145)] not-italic font-display italic">websites and apps</em> for global companies.
          </h1>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href="#contact" className="group inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3.5 text-sm font-medium hover:opacity-90 transition">
              Start a project
              <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>

        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10 border border-white/10 rounded-2xl overflow-hidden">
          {stats.map((s) => (
            <div key={s.l} className="bg-black/40 backdrop-blur p-6">
              <div className="font-display text-4xl md:text-5xl text-white">{s.v}</div>
              <div className="mt-3 text-sm text-white font-medium">{s.l}</div>
              <div className="text-xs text-white/55 mt-0.5">{s.s}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TrustBar() {
  return (
    <section className="border-y border-border bg-secondary/40 py-10">
      <div className="mx-auto max-w-7xl px-6 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12">
        <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground">Trusted by teams that ship to</p>
        <div className="flex items-center gap-8 sm:gap-12">
          <img src={metaLogo} alt="Meta" className="h-12 object-contain opacity-80 hover:opacity-100 transition" />
          <img src={amazonLogo} alt="Amazon" className="h-14 object-contain opacity-90 hover:opacity-100 transition" />
        </div>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section id="work" className="py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-end justify-between flex-wrap gap-6">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground">Products</p>
            <h2 className="mt-3 font-display text-4xl md:text-6xl text-foreground max-w-2xl">Some of the products we built.</h2>
          </div>
          <a href="#" className="inline-flex items-center gap-1 text-sm font-medium hover:gap-2 transition-all">See all <ArrowRight className="h-4 w-4" /></a>
        </div>
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p, i) => (
            <a key={p.name} href={p.url} target="_blank" rel="noreferrer"
              className="group relative rounded-2xl border border-border bg-card p-7 hover:shadow-[var(--shadow-elevated)] hover:-translate-y-1 transition-all duration-300 overflow-hidden">
              <div className="absolute inset-0 bg-grid opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] tracking-wider uppercase text-muted-foreground">{p.tag}</span>
                  <span className="text-[11px] text-muted-foreground tabular-nums">0{i + 1}</span>
                </div>
                <h3 className="mt-8 font-display text-3xl text-foreground">{p.name}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                <div className="mt-10 flex items-center gap-1 text-sm font-medium text-foreground">
                  Visit site <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-28 bg-primary text-primary-foreground border-y border-primary">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <p className="text-xs tracking-[0.2em] uppercase text-primary-foreground/70">What we do</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">Build fast. Grow smart. Focus on impact.</h2>
            <p className="mt-5 text-primary-foreground/80 max-w-md">
              From zero-to-one MVPs to scaling traction, we partner with founders end-to-end across product, growth and design.
            </p>
            <a href="#contact" className="mt-8 inline-flex items-center gap-1 text-sm font-medium hover:gap-2 transition-all">Get in touch <ArrowRight className="h-4 w-4" /></a>
          </div>
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-px bg-primary-foreground/20 rounded-2xl overflow-hidden border border-primary-foreground/20">
            {services.map((s) => (
              <div key={s.n} className="bg-primary p-7 hover:bg-primary-foreground/10 transition">
                <div className="flex items-baseline gap-3">
                  <span className="text-xs text-primary-foreground/60 tabular-nums">{s.n}</span>
                  <h3 className="font-medium">{s.t}</h3>
                </div>
                <p className="mt-3 text-sm text-primary-foreground/80 leading-relaxed">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="process" className="py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground">How we work</p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl text-foreground">A simple, sharp process.</h2>
          <p className="mt-4 text-muted-foreground">Four focused stages - from rough idea to a product growing in the wild.</p>
        </div>
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border rounded-2xl overflow-hidden">
          {process.map((p) => (
            <div key={p.n} className="bg-background p-8 relative group hover:bg-secondary/40 transition">
              <div className="font-display text-5xl text-muted-foreground/40 group-hover:text-[var(--accent)] transition-colors">{p.n}</div>
              <h3 className="mt-6 font-display text-2xl text-foreground">{p.t}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{p.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="py-28 bg-secondary/40 border-y border-border">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground">Trusted by founders</p>
        <div className="mt-10 grid md:grid-cols-3 gap-5">
          {testimonials.map((t) => (
            <figure key={t.n} className="rounded-2xl border border-border bg-background p-8 flex flex-col">
              <blockquote className="font-display text-xl text-foreground leading-snug">"{t.q}"</blockquote>
              <figcaption className="mt-8 pt-6 border-t border-border flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-foreground text-background grid place-items-center text-sm font-semibold">{t.n[0]}</div>
                <div>
                  <div className="text-sm font-medium text-foreground">{t.n}</div>
                  <div className="text-xs text-muted-foreground">{t.r}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section id="contact" className="py-28">
      <div className="mx-auto max-w-5xl px-6 text-center">
        <h2 className="font-display text-5xl md:text-7xl text-foreground leading-[1.02]">
          Got an idea <em className="italic text-[var(--accent)]">worth building?</em>
        </h2>
        <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto">
          Tell us about it. We'll help you scope it, ship it, and grow it - without the noise.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a href="mailto:hello@hallatech.studio" className="group inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3.5 text-sm font-medium hover:opacity-90 transition">
            Start a project
            <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <a href="#work" className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3.5 text-sm hover:bg-secondary transition">
            See our work
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <div className="mx-auto max-w-7xl px-6 flex flex-wrap items-center justify-between gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[oklch(0.55_0.18_145)]" />
          <span className="font-semibold text-foreground">HallaTech</span>
          <span>© {new Date().getFullYear()}</span>
        </div>
        <div className="flex gap-6">
          <a href="#work" className="hover:text-foreground transition">Work</a>
          <a href="#services" className="hover:text-foreground transition">Services</a>
          <a href="#process" className="hover:text-foreground transition">Process</a>
          <a href="mailto:hello@hallatech.studio" className="hover:text-foreground transition">Contact</a>
        </div>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <main className="bg-background text-foreground">
      <Hero />
      <TrustBar />
      <Work />
      <Services />
      <Process />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
