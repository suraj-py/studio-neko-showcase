import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site-chrome";
import { ArrowRight, MapPin, Zap, Users, Target } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Studio Neko — Website Development Company in Mumbai" },
      { name: "description", content: "Learn about Studio Neko, a Mumbai-based website and mobile app development company building custom software for businesses across India and worldwide." },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "About Studio Neko — Mumbai Software Agency" },
      { property: "og:description", content: "Meet the team behind Studio Neko — a boutique Mumbai software agency specialising in web, mobile and custom software development." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/about" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "About Studio Neko" },
      { name: "twitter:description", content: "A boutique Mumbai software agency building custom web and mobile apps." },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteLayout>
      <section className="relative pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div className="absolute inset-0 grid-bg opacity-30 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-teal">
            <span className="h-px w-8 bg-teal" /> About Us
          </div>
          <h1 className="mt-5 font-display text-5xl sm:text-6xl font-bold leading-[1.05] tracking-tight">
            A boutique software studio, <span className="text-teal italic">rooted in Mumbai</span>.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl">
            Studio Neko is a small team of designers and engineers building websites, mobile apps
            and custom software for founders and growing businesses. We move fast, ship well and
            treat every project like it's our own.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 space-y-6 text-muted-foreground leading-relaxed">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">Our story</h2>
          <p>
            Studio Neko was founded in Mumbai with a simple belief: great software should feel
            effortless to use and honest to build. We started as a group of independent designers
            and full-stack engineers frustrated with bloated agencies, opaque timelines and
            products that never quite matched the pitch deck. So we built the studio we wished we
            could hire — small, senior and obsessive about craft.
          </p>
          <p>
            Today we partner with restaurants in Bandra, D2C brands across India, healthcare
            operators, retail businesses and international founders shipping their first MVP. We
            work in transparent sprints, share weekly progress and hand over clean, documented
            code so your team stays in control long after launch.
          </p>

          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground pt-6">What we believe</h2>
          <ul className="space-y-4">
            <li><strong className="text-foreground">Craft over quantity.</strong> We take on a handful of clients at a time so every project gets senior attention end-to-end.</li>
            <li><strong className="text-foreground">Clarity over jargon.</strong> No buzzwords, no smoke. Just clear scopes, fixed prices and honest timelines.</li>
            <li><strong className="text-foreground">Shipping over showing off.</strong> The best design is the one that goes live and earns its keep.</li>
            <li><strong className="text-foreground">Partnership over billing hours.</strong> We think in outcomes, not invoices.</li>
          </ul>

          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground pt-6">What we do</h2>
          <p>
            We are a full-service <strong>web and mobile app development company</strong>. Our team
            builds marketing sites, ecommerce storefronts, native mobile apps, internal tools,
            dashboards and automation. We also work as a <strong>custom software development
            agency</strong> for companies that have outgrown off-the-shelf tools.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            [MapPin, "Based in Mumbai", "Serving clients across India and worldwide."],
            [Zap, "4–8 Week Delivery", "Fixed scope, fixed price, delivered on time."],
            [Users, "Senior Team", "No juniors hidden behind account managers."],
            [Target, "Outcome Driven", "We measure success by what ships and performs."],
          ].map(([Icon, title, desc], i) => (
            <div key={i} className="rounded-2xl border border-border bg-card p-6">
              <Icon className="h-6 w-6 text-teal" />
              <div className="mt-3 font-semibold text-foreground">{title as string}</div>
              <p className="mt-2 text-sm text-muted-foreground">{desc as string}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 rounded-3xl border border-border bg-card p-10 sm:p-14 text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
            Have a project in mind?
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Tell us what you want to build. We'll respond within 24 hours with a clear plan, an
            honest timeline and a fixed price.
          </p>
          <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-teal px-5 py-3 text-sm font-semibold text-teal-foreground hover:opacity-90 transition">
            Get in touch <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
