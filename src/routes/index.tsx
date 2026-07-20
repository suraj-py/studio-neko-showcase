import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  Globe,
  Smartphone,
  Code2,
  Workflow,
  MapPin,
  Zap,
  MessageCircle,
  Lock,
  Check,
  ArrowRight,
  UtensilsCrossed,
  ShoppingBag,
  Stethoscope,
  Building2,
  Truck,
  Briefcase,
  Mail,
  Phone,
  ArrowUpRight,
} from "lucide-react";
import { SiteNav, SiteFooter } from "@/components/site-chrome";
import emailjs from "@emailjs/browser";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Website Development Company in Mumbai | Studio Neko — Web & Mobile App Development",
      },
      {
        name: "description",
        content:
          "Studio Neko is a leading website development company in Mumbai offering custom website, mobile app, ecommerce and software development services for businesses across India and worldwide.",
      },
      {
        name: "keywords",
        content:
          "website development company, website development company in mumbai, best website development company in mumbai, ecommerce website development company in mumbai, custom website development company, wordpress website development company, mobile app development company, custom mobile app development company, healthcare mobile app development company, web and mobile app development company, best mobile app development company in mumbai, mobile app development company in india, software development agency, custom software development agency, software development agencies in new york, software development agencies in india",
      },
      { name: "author", content: "Studio Neko" },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { name: "geo.region", content: "IN-MH" },
      { name: "geo.placename", content: "Mumbai" },
      { property: "og:title", content: "Website Development Company in Mumbai | Studio Neko" },
      {
        property: "og:description",
        content:
          "Custom website development, mobile app development and software solutions from a top Mumbai-based agency. Ecommerce, WordPress, healthcare apps and more.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { property: "og:site_name", content: "Studio Neko" },
      { property: "og:locale", content: "en_IN" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Website Development Company in Mumbai | Studio Neko" },
      {
        name: "twitter:description",
        content:
          "Custom website, mobile app and software development from Mumbai. Serving clients in India, New York and worldwide.",
      },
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
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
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
            Studio Neko is a Mumbai-based software agency building custom apps, websites, and
            digital tools for businesses that want to grow.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-teal px-5 py-3 text-sm font-semibold text-teal-foreground hover:opacity-90 transition"
            >
              Book a Free Discovery Call <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-5 py-3 text-sm font-semibold text-foreground hover:bg-card transition"
            >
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
              <div
                key={i}
                className="flex items-center gap-2 rounded-xl border border-border bg-card/50 px-3 py-2.5"
              >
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
    {
      icon: Globe,
      title: "Website Development",
      desc: "Fast, beautiful websites and e-commerce stores that convert visitors into customers.",
    },
    {
      icon: Smartphone,
      title: "Mobile Apps",
      desc: "iOS and Android apps your customers will actually use every day.",
    },
    {
      icon: Code2,
      title: "Custom Software",
      desc: "Tailored business tools that replace manual work and save your team hours every week.",
    },
    {
      icon: Workflow,
      title: "Business Automation",
      desc: "Connect your systems, automate your workflows, and free your team for what matters.",
    },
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
            <div
              key={i}
              className="reveal group relative overflow-hidden rounded-3xl border border-border bg-card p-8 transition hover:border-teal/40 hover:-translate-y-1 duration-300"
            >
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
        <h2 className="reveal font-display text-4xl sm:text-5xl font-bold tracking-tight">
          We know your industry.
        </h2>
        <p className="reveal mt-4 text-muted-foreground max-w-2xl mx-auto">
          We've built for businesses across Mumbai — from Bandra to BKC to Navi Mumbai.
        </p>
        <div className="reveal mt-10 flex flex-wrap justify-center gap-3">
          {items.map(([Icon, label]) => (
            <div
              key={label}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2.5 text-sm hover:border-teal/40 transition"
            >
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
    {
      n: "02",
      t: "Proposal & Scope",
      d: "Clear quote with timeline, cost, and deliverables. No hidden fees.",
    },
    {
      n: "03",
      t: "Design & Build",
      d: "Weekly updates and demos. You see progress every step of the way.",
    },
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
    <div
      className="relative h-52 overflow-hidden rounded-2xl border border-border"
      style={{ background: arts[variant] }}
    >
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute inset-6 rounded-xl border border-white/15 bg-background/30 backdrop-blur-sm" />
      <div className="absolute top-10 left-10 h-2 w-20 rounded-full bg-white/30" />
      <div className="absolute top-14 left-10 h-2 w-32 rounded-full bg-white/15" />
    </div>
  );
}

function Work() {
  const projects = [
    {
      t: "Pharma Manufacturer Website",
      d: "A concept site for a pharmaceutical manufacturer — certifications, product range, and manufacturing capabilities front and center.",
      tags: ["#WebApp", "#React", "#B2B"],
      url: "https://novacurepharma.netlify.app/",
    },
    {
      t: "Gym & Fitness Club Website",
      d: "A concept site for a fitness club — classes, trainers, and membership info designed to drive sign-ups.",
      tags: ["#WebApp", "#Marketing", "#Booking"],
      url: "https://fitnessplanetclub.netlify.app/",
    },
    {
      t: "Interior Design Studio Website",
      d: "A concept site for a premium interior design studio — portfolio-led, built to showcase visual work.",
      tags: ["#WebApp", "#Design", "#Portfolio"],
      url: "https://auradesigners.netlify.app/",
    },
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
        <p className="reveal mt-4 text-sm text-muted-foreground max-w-2xl">
          These are concept builds we created to demonstrate our process and capability — not live
          client projects (yet). Click any card to view the live demo.
        </p>
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {projects.map((p) => (
            <a
              key={p.t}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="reveal group block rounded-3xl border border-border bg-card p-5 hover:border-teal/40 transition"
            >
              <div className="relative overflow-hidden rounded-2xl border border-border aspect-[4/3] bg-muted">
                <img
                  src={`https://api.microlink.io/?url=${encodeURIComponent(
                    p.url,
                  )}&screenshot=true&meta=false&embed=screenshot.url`}
                  alt={`${p.t} preview`}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-full bg-background/90 border border-border px-2.5 py-1 text-[10px] font-mono uppercase tracking-wide text-muted-foreground">
                  Concept Build
                </span>
              </div>
              <h3 className="mt-5 text-lg font-semibold group-hover:text-teal transition">{p.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.d}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="text-xs text-teal/90 font-mono">
                    {t}
                  </span>
                ))}
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-teal">
                View live demo
                <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
              </span>
            </a>
          ))}
        </div>
        <p className="reveal mt-8 text-sm text-muted-foreground text-center">
          More concept builds available on request.
        </p>
      </div>
    </section>
  );
}

function Pricing() {
  const tiers = [
    {
      name: "Starter",
      price: "₹24,999",
      sub: "Website or Landing Page",
      popular: false,
      features: [
        "Responsive design",
        "Up to 5 pages",
        "Contact form",
        "WhatsApp button",
        "3 months support",
      ],
    },
    {
      name: "Growth",
      startingFrom: "Starting from",
      price: "₹49,999",
      sub: "Web App or Mobile App",
      popular: true,
      features: [
        "Custom features",
        "Admin dashboard",
        "API integrations",
        "User authentication",
        "6 months support",
      ],
    },
    {
      name: "Enterprise",
      price: "Custom",
      sub: "Full Business Platform",
      popular: false,
      features: [
        "End-to-end solution",
        "Dedicated team",
        "Priority support",
        "Ongoing retainer",
        "SLA guarantee",
      ],
    },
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
            <div
              key={t.name}
              className={`reveal relative rounded-3xl border p-8 flex flex-col ${t.popular ? "border-teal/60 bg-card shadow-[0_0_60px_-20px_oklch(0.78_0.13_195/0.5)]" : "border-border bg-card"}`}
            >
              {t.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-teal px-3 py-1 text-xs font-semibold text-teal-foreground">
                  Most Popular
                </span>
              )}
              <h3 className="text-sm font-mono uppercase tracking-widest text-muted-foreground">
                {t.name}
              </h3>
              <div className="mt-4">
                {t.startingFrom && (
                  <p className="text-xs text-muted-foreground mb-1">{t.startingFrom}</p>
                )}
                <div className="font-display text-4xl font-bold">{t.price}</div>
              </div>
              <div className="mt-1 text-sm text-muted-foreground">{t.sub}</div>
              <ul className="mt-6 space-y-3 flex-1">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <Check className="h-4 w-4 text-teal mt-0.5 shrink-0" /> {f}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`mt-8 inline-flex justify-center items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold transition ${t.popular ? "bg-teal text-teal-foreground hover:opacity-90" : "border border-border hover:bg-accent"}`}
              >
                Get Started <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>
        <p className="reveal mt-10 text-center text-sm text-muted-foreground">
          Not sure which plan fits?{" "}
          <a href="#contact" className="text-teal underline-offset-4 hover:underline">
            Book a free call
          </a>{" "}
          and we'll figure it out together.
        </p>
      </div>
    </section>
  );
}

function Faq() {
  const items = [
    {
      q: "How long does a project take?",
      a: "Most websites launch in 4–6 weeks. Web apps and mobile apps typically take 6–10 weeks depending on scope, discussed upfront in your proposal.",
    },
    {
      q: "Do you build on WordPress or custom code?",
      a: "Both. We recommend WordPress for content-heavy sites you'll update often, and custom code (React/Next.js) for apps, dashboards, or anything with custom functionality.",
    },
    {
      q: "What's included in the ₹24,999 Starter plan?",
      a: "A responsive 5-page website, contact form, WhatsApp integration, and 3 months of post-launch support.",
    },
    {
      q: "Do you offer ongoing maintenance?",
      a: "Yes — every plan includes a support window, and we offer monthly retainers after that for updates, hosting, and changes.",
    },
    {
      q: "Can I see more of your work?",
      a: "Absolutely — book a discovery call and we'll walk you through relevant examples for your industry.",
    },
  ];
  return (
    <section id="faq" className="py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="reveal text-center">
          <SectionLabel>FAQ</SectionLabel>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-bold tracking-tight">
            Frequently asked <span className="text-teal italic">questions.</span>
          </h2>
        </div>
        <div className="mt-14 space-y-4">
          {items.map((item) => (
            <div
              key={item.q}
              className="reveal rounded-2xl border border-border bg-card p-6 sm:p-7"
            >
              <h3 className="font-semibold text-foreground">{item.q}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyStudioNeko() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="reveal text-center max-w-2xl mx-auto">
          <SectionLabel>Why Studio Neko</SectionLabel>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-bold tracking-tight">
            A note from the <span className="text-teal italic">founder.</span>
          </h2>
        </div>
        <div className="reveal mt-12 rounded-3xl border border-border bg-card p-8 sm:p-12 space-y-5 text-muted-foreground leading-relaxed">
          <p>
            Studio Neko started with a simple frustration: most small businesses in Mumbai get
            either overpriced agency fluff or unreliable freelancers who disappear mid-project. I
            wanted to build something in between — senior-level engineering, honest pricing, and
            someone who actually picks up the phone.
          </p>
          <p>
            I personally work on every project that comes through Studio Neko. No handoffs to junior
            teams, no surprise scope creep, no jargon. You'll know exactly what's being built, when,
            and why.
          </p>
          <p>
            We're currently onboarding our first cohort of Mumbai businesses — which means founding
            clients get closer attention and more flexibility on scope than we'll be able to offer
            once we scale up.
          </p>
          <div className="pt-4 border-t border-border flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-teal/15 grid place-items-center text-teal font-display font-bold">
              S
            </div>
            <div>
              <div className="font-semibold text-foreground text-sm">Suraj</div>
              <div className="text-xs text-muted-foreground">Founder, Studio Neko</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formRef.current) return;
    setLoading(true);
    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );

      setSent(true);
      formRef.current.reset();
    } catch (error) {
      console.error(error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal max-w-3xl">
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight">
            Let's build something <span className="text-teal italic">great</span> together.
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Book a free 30-minute discovery call — no commitment, no pressure. Just a conversation
            about what you want to build.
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
                <button
                  onClick={() => setSent(false)}
                  className="mt-6 text-sm text-teal hover:underline"
                >
                  Send another message
                </button>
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
                <button
                  type="submit"
                  className="mt-2 inline-flex justify-center items-center gap-2 rounded-full bg-teal px-5 py-3.5 text-sm font-semibold text-teal-foreground hover:opacity-90 transition"
                  disabled={loading}
                >
                  {loading ? "Sending..." : "Send message"} <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
          <aside className="reveal lg:col-span-2 space-y-3">
            {[
              [Mail, "hello@studioneko.in"],
              [Phone, "+91 7208189180"],
              [MapPin, "Mumbai, Maharashtra"],
              [MessageCircle, "Available on WhatsApp"],
            ].map(([Icon, val], i) => (
              <div
                key={i}
                className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5"
              >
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

function Field({
  label,
  name,
  type = "text",
  textarea = false,
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  textarea?: boolean;
  required?: boolean;
}) {
  const cls =
    "w-full rounded-xl border border-border bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-teal focus:ring-2 focus:ring-teal/20 transition";
  return (
    <label className="block">
      <span className="text-xs font-medium text-muted-foreground">
        {label}
        {required && " *"}
      </span>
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

function SeoContent() {
  return (
    <section id="about-seo" className="py-24 sm:py-32 border-t border-border/60">
      <div className="mx-auto max-w-4xl px-5 sm:px-8 space-y-6 text-muted-foreground leading-relaxed">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
          Studio Neko — Website & Software Development, Mumbai
        </h2>
        <p>
          Studio Neko is a boutique website and software development agency based in Mumbai. We
          build custom websites, mobile apps, and business tools for founders, small businesses, and
          growing brands — from restaurant ordering systems to clinic management apps to internal
          dashboards that replace spreadsheets.
        </p>
        <p>
          We specialize in fast, fixed-price delivery (4–8 weeks), transparent weekly updates, and
          senior engineering on every project — no juniors hidden behind account managers. Whether
          you need a WordPress site, a Shopify or custom ecommerce store, a React/React Native app,
          or custom software, we bring the same craft and clarity to every build.
        </p>
        <p>Based in Mumbai, working with businesses across India.</p>
      </div>
    </section>
  );
}

function Home() {
  useReveal();
  return (
    <div className="min-h-screen">
      <SiteNav />
      <main>
        <Hero />
        <Services />
        <Industries />
        <Process />
        <Work />
        <Pricing />
        <Faq />
        <WhyStudioNeko />
        <Contact />
        <SeoContent />
      </main>
      <SiteFooter />
    </div>
  );
}
