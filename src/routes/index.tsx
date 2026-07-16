import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  Globe, Smartphone, Code2, Workflow, MapPin, Zap, MessageCircle,
  Lock, Check, Star, ArrowRight,
  UtensilsCrossed, ShoppingBag, Stethoscope, Building2, Truck, Briefcase,
  Mail, Phone, ArrowUpRight,
} from "lucide-react";
import { SiteNav, SiteFooter } from "@/components/site-chrome";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Website Development Company in Mumbai | Studio Neko — Web & Mobile App Development" },
      { name: "description", content: "Studio Neko is a leading website development company in Mumbai offering custom website, mobile app, ecommerce and software development services for businesses across India and worldwide." },
      { name: "keywords", content: "website development company, website development company in mumbai, best website development company in mumbai, ecommerce website development company in mumbai, custom website development company, wordpress website development company, mobile app development company, custom mobile app development company, healthcare mobile app development company, web and mobile app development company, best mobile app development company in mumbai, mobile app development company in india, software development agency, custom software development agency, software development agencies in new york, software development agencies in india" },
      { name: "author", content: "Studio Neko" },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { name: "geo.region", content: "IN-MH" },
      { name: "geo.placename", content: "Mumbai" },
      { property: "og:title", content: "Website Development Company in Mumbai | Studio Neko" },
      { property: "og:description", content: "Custom website development, mobile app development and software solutions from a top Mumbai-based agency. Ecommerce, WordPress, healthcare apps and more." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { property: "og:site_name", content: "Studio Neko" },
      { property: "og:locale", content: "en_IN" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Website Development Company in Mumbai | Studio Neko" },
      { name: "twitter:description", content: "Custom website, mobile app and software development from Mumbai. Serving clients in India, New York and worldwide." },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: "Studio Neko",
          description:
            "Website development company in Mumbai offering custom website, mobile app, ecommerce and software development services.",
          url: "/",
          areaServed: ["Mumbai", "India", "New York", "Worldwide"],
          address: {
            "@type": "PostalAddress",
            addressLocality: "Mumbai",
            addressRegion: "Maharashtra",
            addressCountry: "IN",
          },
          serviceType: [
            "Website Development",
            "Mobile App Development",
            "Custom Software Development",
            "Ecommerce Website Development",
            "WordPress Website Development",
            "Healthcare Mobile App Development",
          ],
        }),
      },
    ],
  }),
  component: Home,
});

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("reveal-in");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function CatLogo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 8 L9 14 L9 22 Q9 26 13 26 L19 26 Q23 26 23 22 L23 14 L27 8 L23 12 L9 12 Z" />
      <circle cx="13" cy="19" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="19" cy="19" r="0.8" fill="currentColor" stroke="none" />
      <path d="M15 22 q1 1 2 0" />
    </svg>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = [
    ["Services", "#services"],
    ["Work", "#work"],
    ["Process", "#process"],
    ["Pricing", "#pricing"],
    ["Contact", "#contact"],
  ] as const;
  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all ${scrolled ? "glass border-b border-border" : ""}`}>
      <nav className="mx-auto max-w-7xl px-5 sm:px-8 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2 text-foreground">
          <CatLogo className="h-7 w-7 text-teal" />
          <span className="font-display text-lg font-bold tracking-tight">Studio Neko</span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          {links.map(([l, h]) => (
            <a key={l} href={h} className="text-sm text-muted-foreground hover:text-foreground transition-colors">{l}</a>
          ))}
        </div>
        <div className="hidden md:block">
          <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-teal px-4 py-2 text-sm font-semibold text-teal-foreground hover:opacity-90 transition">
            Book a Free Call <ArrowRight className="h-4 w-4" />
          </a>
        </div>
        <button onClick={() => setOpen((v) => !v)} className="md:hidden p-2 text-foreground" aria-label="Toggle menu">
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>
      {open && (
        <div className="md:hidden glass border-t border-border">
          <div className="px-5 py-4 flex flex-col gap-3">
            {links.map(([l, h]) => (
              <a key={l} href={h} onClick={() => setOpen(false)} className="text-foreground py-2">{l}</a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-teal px-4 py-3 text-sm font-semibold text-teal-foreground">
              Book a Free Call <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function HeroVisual() {
  return (
    <div className="relative aspect-square w-full max-w-lg mx-auto">
      <div className="absolute inset-0 grid-bg rounded-3xl border border-border opacity-60" />
      <div className="absolute -top-4 left-6 right-10 rounded-2xl border border-border bg-card p-4 shadow-2xl">
        <div className="flex items-center gap-1.5 mb-3">
          <div className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
          <div className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
          <div className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
        </div>
        <pre className="text-[11px] leading-relaxed text-muted-foreground font-mono overflow-hidden">
{`const neko = await build({
  product: "your idea",
  team: "studio-neko",
  city: "Mumbai",
});
// → shipped in 4–8 weeks ✦`}
        </pre>
      </div>
      <div className="absolute top-32 right-0 w-64 rounded-2xl border border-border bg-card p-5 shadow-2xl">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs text-muted-foreground">Active Users</span>
          <span className="text-[10px] text-teal font-semibold">+24%</span>
        </div>
        <div className="text-2xl font-display font-bold">12,480</div>
        <div className="mt-3 flex items-end gap-1 h-12">
          {[40, 55, 38, 62, 70, 58, 80, 72, 90].map((h, i) => (
            <div key={i} className="flex-1 rounded-sm bg-teal/70" style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
      <div className="absolute bottom-2 left-2 w-56 rounded-2xl border border-border bg-card p-4 shadow-2xl">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-teal/15 grid place-items-center text-teal">
            <Check className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-semibold">Order #1284</div>
            <div className="text-xs text-muted-foreground">Delivered · ₹860</div>
          </div>
        </div>
      </div>
      <div className="absolute -bottom-6 right-6 rounded-full border border-border bg-card px-4 py-2 shadow-2xl text-xs flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" /> Shipping today
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <div className="reveal">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-teal" />
            Now booking projects for Q3
          </div>
          <h1 className="mt-5 font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.02] tracking-tight">
            We build software that <span className="text-teal italic">grows</span> your business.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl">
            Studio Neko is a Mumbai-based software agency building custom apps, websites, and digital tools for businesses that want to grow.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-teal px-5 py-3 text-sm font-semibold text-teal-foreground hover:opacity-90 transition">
              Book a Free Discovery Call <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#work" className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-5 py-3 text-sm font-semibold text-foreground hover:bg-card transition">
              See Our Work
            </a>
          </div>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            {[
              [MapPin, "Based in Mumbai"],
              [Zap, "4–8 Week Delivery"],
              [MessageCircle, "Free Discovery Call"],
              [Lock, "Fixed Price Projects"],
            ].map(([Icon, label], i) => (
              <div key={i} className="flex items-center gap-2 rounded-xl border border-border bg-card/50 px-3 py-2.5">
                <Icon className="h-4 w-4 text-teal shrink-0" />
                <span className="text-muted-foreground truncate">{label as string}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="reveal">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-teal">
      <span className="h-px w-8 bg-teal" /> {children}
    </div>
  );
}

function Services() {
  const items = [
    { icon: Globe, title: "Website Development", desc: "Fast, beautiful websites and e-commerce stores that convert visitors into customers." },
    { icon: Smartphone, title: "Mobile Apps", desc: "iOS and Android apps your customers will actually use every day." },
    { icon: Code2, title: "Custom Software", desc: "Tailored business tools that replace manual work and save your team hours every week." },
    { icon: Workflow, title: "Business Automation", desc: "Connect your systems, automate your workflows, and free your team for what matters." },
  ];
  return (
    <section id="services" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal max-w-2xl">
          <SectionLabel>What We Build</SectionLabel>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-bold tracking-tight">
            Four ways we help <span className="text-teal">Mumbai businesses</span> grow.
          </h2>
        </div>
        <div className="mt-14 grid sm:grid-cols-2 gap-5">
          {items.map(({ icon: Icon, title, desc }, i) => (
            <div key={i} className="reveal group relative overflow-hidden rounded-3xl border border-border bg-card p-8 transition hover:border-teal/40 hover:-translate-y-1 duration-300">
              <div className="absolute -top-20 -right-20 h-48 w-48 rounded-full bg-teal/0 group-hover:bg-teal/10 blur-3xl transition-all duration-500" />
              <div className="relative">
                <div className="h-12 w-12 rounded-2xl bg-teal/10 grid place-items-center text-teal">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-xl font-semibold">{title}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{desc}</p>
                <div className="mt-6 inline-flex items-center gap-1 text-sm text-teal opacity-0 group-hover:opacity-100 transition">
                  Learn more <ArrowUpRight className="h-4 w-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Industries() {
  const items = [
    [UtensilsCrossed, "Restaurants & F&B"],
    [ShoppingBag, "Retail & E-Commerce"],
    [Stethoscope, "Healthcare & Clinics"],
    [Building2, "Real Estate"],
    [Truck, "Logistics & Transport"],
    [Briefcase, "Professional Services"],
  ] as const;
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 text-center">
        <h2 className="reveal font-display text-4xl sm:text-5xl font-bold tracking-tight">We know your industry.</h2>
        <p className="reveal mt-4 text-muted-foreground max-w-2xl mx-auto">
          We've built for businesses across Mumbai — from Bandra to BKC to Navi Mumbai.
        </p>
        <div className="reveal mt-10 flex flex-wrap justify-center gap-3">
          {items.map(([Icon, label]) => (
            <div key={label} className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2.5 text-sm hover:border-teal/40 transition">
              <Icon className="h-4 w-4 text-teal" />
              {label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    { n: "01", t: "Discovery Call", d: "Free 30-min call to understand your business and goals." },
    { n: "02", t: "Proposal & Scope", d: "Clear quote with timeline, cost, and deliverables. No hidden fees." },
    { n: "03", t: "Design & Build", d: "Weekly updates and demos. You see progress every step of the way." },
    { n: "04", t: "Launch & Support", d: "We go live together and stay with you after launch." },
  ];
  return (
    <section id="process" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal max-w-2xl">
          <SectionLabel>How We Work</SectionLabel>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-bold tracking-tight">
            Simple. Transparent. <span className="text-teal italic">No surprises.</span>
          </h2>
        </div>
        <div className="mt-16 grid md:grid-cols-4 gap-6 relative">
          <div className="hidden md:block absolute top-8 left-12 right-12 h-px bg-gradient-to-r from-teal/40 via-border to-teal/40" />
          {steps.map((s) => (
            <div key={s.n} className="reveal relative">
              <div className="relative z-10 h-16 w-16 rounded-2xl border border-border bg-card grid place-items-center font-display text-2xl font-bold text-teal">
                {s.n}
              </div>
              <h3 className="mt-5 text-lg font-semibold">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectArt({ variant }: { variant: number }) {
  const arts = [
    "linear-gradient(135deg, oklch(0.78 0.13 195 / 0.4), oklch(0.45 0.18 280 / 0.35))",
    "linear-gradient(135deg, oklch(0.70 0.17 30 / 0.35), oklch(0.78 0.13 195 / 0.35))",
    "linear-gradient(135deg, oklch(0.55 0.15 150 / 0.35), oklch(0.78 0.13 195 / 0.30))",
  ];
  return (
    <div className="relative h-52 overflow-hidden rounded-2xl border border-border" style={{ background: arts[variant] }}>
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute inset-6 rounded-xl border border-white/15 bg-background/30 backdrop-blur-sm" />
      <div className="absolute top-10 left-10 h-2 w-20 rounded-full bg-white/30" />
      <div className="absolute top-14 left-10 h-2 w-32 rounded-full bg-white/15" />
    </div>
  );
}

function Work() {
  const projects = [
    { t: "Restaurant Ordering System", d: "Built an online ordering and table booking platform for a Mumbai café. Launched in 5 weeks.", tags: ["#WebApp", "#React", "#Payments"] },
    { t: "Clinic Appointment App", d: "Mobile app for a Mumbai clinic to manage appointments, reminders, and patient records.", tags: ["#MobileApp", "#ReactNative", "#Healthcare"] },
    { t: "Inventory Management Tool", d: "Custom dashboard for a Mumbai retailer to manage stock, billing, and supplier orders.", tags: ["#CustomSoftware", "#Dashboard", "#Automation"] },
  ];
  return (
    <section id="work" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal max-w-2xl">
          <SectionLabel>Selected Work</SectionLabel>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-bold tracking-tight">
            Projects we're <span className="text-teal italic">proud of.</span>
          </h2>
        </div>
        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <article key={p.t} className="reveal group rounded-3xl border border-border bg-card p-5 hover:border-teal/40 transition">
              <ProjectArt variant={i} />
              <h3 className="mt-5 text-lg font-semibold">{p.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.d}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="text-xs text-teal/90 font-mono">{t}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
        <p className="reveal mt-8 text-sm text-muted-foreground text-center">More projects available on request.</p>
      </div>
    </section>
  );
}

function Pricing() {
  const tiers = [
    { name: "Starter", price: "₹49,999", sub: "Website or Landing Page", popular: false,
      features: ["Responsive design", "Up to 5 pages", "Contact form", "WhatsApp button", "3 months support"] },
    { name: "Growth", price: "₹1,49,999", sub: "Web App or Mobile App", popular: true,
      features: ["Custom features", "Admin dashboard", "API integrations", "User authentication", "6 months support"] },
    { name: "Enterprise", price: "Custom", sub: "Full Business Platform", popular: false,
      features: ["End-to-end solution", "Dedicated team", "Priority support", "Ongoing retainer", "SLA guarantee"] },
  ];
  return (
    <section id="pricing" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal text-center max-w-2xl mx-auto">
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight">
            Simple pricing. <span className="text-teal italic">No surprises.</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Fixed-price projects so you always know what you're paying before we start.
          </p>
        </div>
        <div className="mt-14 grid md:grid-cols-3 gap-6 items-stretch">
          {tiers.map((t) => (
            <div key={t.name} className={`reveal relative rounded-3xl border p-8 flex flex-col ${t.popular ? "border-teal/60 bg-card shadow-[0_0_60px_-20px_oklch(0.78_0.13_195/0.5)]" : "border-border bg-card"}`}>
              {t.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-teal px-3 py-1 text-xs font-semibold text-teal-foreground">
                  Most Popular
                </span>
              )}
              <h3 className="text-sm font-mono uppercase tracking-widest text-muted-foreground">{t.name}</h3>
              <div className="mt-4 font-display text-4xl font-bold">{t.price}</div>
              <div className="mt-1 text-sm text-muted-foreground">{t.sub}</div>
              <ul className="mt-6 space-y-3 flex-1">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <Check className="h-4 w-4 text-teal mt-0.5 shrink-0" /> {f}
                  </li>
                ))}
              </ul>
              <a href="#contact" className={`mt-8 inline-flex justify-center items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold transition ${t.popular ? "bg-teal text-teal-foreground hover:opacity-90" : "border border-border hover:bg-accent"}`}>
                Get Started <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>
        <p className="reveal mt-10 text-center text-sm text-muted-foreground">
          Not sure which plan fits? <a href="#contact" className="text-teal underline-offset-4 hover:underline">Book a free call</a> and we'll figure it out together.
        </p>
      </div>
    </section>
  );
}

function Testimonials() {
  const list = [
    { q: "The team at Studio Neko understood our business from day one. They built exactly what we needed and delivered on time.", n: "Rahul M.", r: "Restaurant Owner, Bandra" },
    { q: "Finally a tech team that explains things in plain language. No jargon, no surprises. Very professional.", n: "Priya S.", r: "Clinic Manager, Andheri" },
    { q: "They turned our manual stock process into a slick dashboard. Saved us hours every week.", n: "Amit K.", r: "Retail Business Owner, Thane" },
  ];
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 className="reveal text-center font-display text-4xl sm:text-5xl font-bold tracking-tight">
          What our <span className="text-teal italic">clients</span> say.
        </h2>
        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {list.map((t) => (
            <figure key={t.n} className="reveal rounded-3xl border border-border bg-card p-7">
              <div className="flex gap-0.5 text-teal">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <blockquote className="mt-5 text-foreground leading-relaxed">"{t.q}"</blockquote>
              <figcaption className="mt-6 pt-5 border-t border-border">
                <div className="font-semibold text-sm">{t.n}</div>
                <div className="text-xs text-muted-foreground">{t.r}</div>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="reveal mt-8 text-center text-xs text-muted-foreground/70">
          Testimonials represent client feedback collected during beta projects.
        </p>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
    formRef.current?.reset();
  };
  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal max-w-3xl">
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight">
            Let's build something <span className="text-teal italic">great</span> together.
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Book a free 30-minute discovery call — no commitment, no pressure. Just a conversation about what you want to build.
          </p>
        </div>
        <div className="mt-14 grid lg:grid-cols-5 gap-8">
          <div className="reveal lg:col-span-3 rounded-3xl border border-border bg-card p-7 sm:p-10">
            {sent ? (
              <div className="text-center py-12">
                <div className="mx-auto h-14 w-14 rounded-full bg-teal/15 grid place-items-center text-teal">
                  <Check className="h-7 w-7" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold">Got it. Talk soon.</h3>
                <p className="mt-2 text-muted-foreground">We'll get back to you within 24 hours.</p>
                <button onClick={() => setSent(false)} className="mt-6 text-sm text-teal hover:underline">Send another message</button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={onSubmit} className="grid gap-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Name" name="name" required />
                  <Field label="Business Name" name="business" />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Email" name="email" type="email" required />
                  <Field label="Phone (optional)" name="phone" type="tel" />
                </div>
                <Field label="What do you want to build?" name="message" textarea required />
                <button type="submit" className="mt-2 inline-flex justify-center items-center gap-2 rounded-full bg-teal px-5 py-3.5 text-sm font-semibold text-teal-foreground hover:opacity-90 transition">
                  Send message <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
          <aside className="reveal lg:col-span-2 space-y-3">
            {[
              [Mail, "hello@studioneko.in"],
              [Phone, "+91 98XXX XXXXX"],
              [MapPin, "Mumbai, Maharashtra"],
              [MessageCircle, "Available on WhatsApp"],
            ].map(([Icon, val], i) => (
              <div key={i} className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5">
                <div className="h-10 w-10 rounded-xl bg-teal/10 grid place-items-center text-teal">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="text-sm">{val as string}</span>
              </div>
            ))}
            <div className="rounded-2xl border border-teal/30 bg-teal/5 p-5 text-sm">
              <div className="font-semibold text-teal">Response promise</div>
              <div className="mt-1 text-muted-foreground">We respond within 24 hours.</div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", textarea = false, required = false }:
  { label: string; name: string; type?: string; textarea?: boolean; required?: boolean }) {
  const cls = "w-full rounded-xl border border-border bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-teal focus:ring-2 focus:ring-teal/20 transition";
  return (
    <label className="block">
      <span className="text-xs font-medium text-muted-foreground">{label}{required && " *"}</span>
      <div className="mt-1.5">
        {textarea ? (
          <textarea name={name} required={required} rows={4} className={cls} />
        ) : (
          <input type={type} name={name} required={required} className={cls} />
        )}
      </div>
    </label>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border mt-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-14">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <div className="flex items-center gap-2">
              <CatLogo className="h-7 w-7 text-teal" />
              <span className="font-display text-lg font-bold">Studio Neko</span>
            </div>
            <p className="mt-3 text-sm text-muted-foreground max-w-sm">
              A Mumbai-based software agency building digital products for ambitious businesses.
            </p>
          </div>
          <div className="flex md:justify-end items-start gap-6">
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {["Services", "Work", "Process", "Pricing", "Privacy Policy", "Terms"].map((l) => (
                <a key={l} href="#" className="text-muted-foreground hover:text-foreground transition">{l}</a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">© 2026 Studio Neko. All rights reserved. Made with ☕ in Mumbai.</p>
          <div className="flex items-center gap-2">
            {[Linkedin, Twitter, Github, Instagram].map((Icon, i) => (
              <a key={i} href="#" aria-label="social" className="h-9 w-9 rounded-full border border-border grid place-items-center text-muted-foreground hover:text-teal hover:border-teal/40 transition">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function SeoContent() {
  return (
    <section id="about-seo" className="py-24 sm:py-32 border-t border-border/60">
      <div className="mx-auto max-w-4xl px-5 sm:px-8 space-y-6 text-muted-foreground leading-relaxed">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
          Studio Neko — A Trusted Website Development Company in Mumbai
        </h2>
        <p>
          Studio Neko is a boutique <strong>website development company in Mumbai</strong> that
          designs, engineers and ships digital products for founders, growing brands and
          enterprises. As a <strong>custom website development company</strong>, we treat every
          engagement as a partnership — starting with your business goals, then translating them
          into fast, reliable and beautifully designed software. From single-page marketing sites
          to multi-country ecommerce platforms, we are the <strong>best website development
          company</strong> to work with when you need craft, clarity and speed under one roof.
        </p>
        <h3 className="font-display text-2xl font-semibold text-foreground pt-4">
          End-to-end Website and Mobile App Development
        </h3>
        <p>
          Modern businesses need more than a brochure site. That is why Studio Neko operates as a
          full <strong>web and mobile app development company</strong>. Our team of designers and
          engineers delivers pixel-perfect responsive websites, headless CMS builds, and native-
          feeling mobile experiences on iOS and Android. As a{" "}
          <strong>mobile app development company</strong> we ship products that feel native,
          launch fast and scale confidently. Whether you need a{" "}
          <strong>custom mobile app development company</strong> for a fintech MVP or a
          <strong> healthcare mobile app development company</strong> that understands compliance,
          data privacy and patient experience, we bring the engineering rigor your industry demands.
        </p>
        <h3 className="font-display text-2xl font-semibold text-foreground pt-4">
          Ecommerce, WordPress and Custom Software
        </h3>
        <p>
          Selling online? We are an <strong>ecommerce website development company in Mumbai</strong>{" "}
          specialising in high-conversion storefronts on Shopify, WooCommerce and headless stacks
          such as Next.js with Stripe or Razorpay. Need editorial flexibility? Our team is a
          seasoned <strong>WordPress website development company</strong>, building bespoke themes,
          custom Gutenberg blocks and performant hosting setups. When off-the-shelf solutions no
          longer fit, we step in as a <strong>custom software development agency</strong> — designing
          internal tools, dashboards, automation and APIs that replace spreadsheets and save your
          team hundreds of hours every month.
        </p>
        <h3 className="font-display text-2xl font-semibold text-foreground pt-4">
          Why Studio Neko Is the Best Website Development Company in Mumbai
        </h3>
        <p>
          Mumbai is home to thousands of digital agencies, but very few combine strategic thinking,
          senior engineering and design taste in one team. We consistently rank among the{" "}
          <strong>best mobile app development company in Mumbai</strong> shortlists because we ship
          measurable outcomes — faster load times, higher conversion, cleaner codebases and
          products that founders are genuinely proud to demo. We work in transparent sprints,
          share weekly progress and hand over documentation so your team stays in control long
          after launch.
        </p>
        <h3 className="font-display text-2xl font-semibold text-foreground pt-4">
          A Global Software Development Agency, Rooted in India
        </h3>
        <p>
          While we are proudly based in Mumbai, our clients span continents. We collaborate with
          startups in Bandra, D2C brands in Delhi and enterprises across Bengaluru, and we are
          often compared to top <strong>software development agencies in India</strong> and even{" "}
          <strong>software development agencies in New York</strong> for the quality of our
          delivery. As a lean <strong>software development agency</strong>, we bring senior
          talent to every project — no juniors hidden behind account managers. That is what makes
          us stand out as a <strong>mobile app development company in India</strong> that punches
          well above its weight.
        </p>
        <h3 className="font-display text-2xl font-semibold text-foreground pt-4">
          Let's build something worth shipping
        </h3>
        <p>
          If you are searching for a reliable <strong>website development company</strong>, a
          scalable <strong>custom software development agency</strong>, or simply the right
          partner to bring your product idea to life, Studio Neko is ready. Tell us about your
          project and we will respond with a clear plan, an honest timeline and a fixed price —
          usually within one working day.
        </p>
      </div>
    </section>
  );
}

function Home() {
  useReveal();
  return (
    <div className="min-h-screen">
      <Nav />
      <main>
        <Hero />
        <Services />
        <Industries />
        <Process />
        <Work />
        <Pricing />
        <Testimonials />
        <Contact />
        <SeoContent />
      </main>
      <Footer />
    </div>
  );
}
