import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, Menu, X, Linkedin, Twitter, Github, Instagram } from "lucide-react";

export function CatLogo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <path
        d="M10 20 L22 28 H42 L54 20 V48 a8 8 0 0 1 -8 8 H18 a8 8 0 0 1 -8 -8 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="38" r="2.5" fill="currentColor" />
      <circle cx="40" cy="38" r="2.5" fill="currentColor" />
      <path
        d="M30 46 q2 2 4 0"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

const NAV_LINKS: Array<{ label: string; href: string; type: "hash" | "route" }> = [
  { label: "Home", href: "/", type: "hash" },
  { label: "Services", href: "/#services", type: "hash" },
  { label: "Work", href: "/#work", type: "hash" },
  { label: "Pricing", href: "/#pricing", type: "hash" },
  { label: "About", href: "/about", type: "route" },
  { label: "Contact", href: "/contact", type: "route" },
];

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all ${scrolled ? "glass border-b border-border" : ""}`}
    >
      <nav className="mx-auto max-w-7xl px-5 sm:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-foreground">
          <CatLogo className="h-7 w-7 text-teal" />
          <span className="font-display text-lg font-bold tracking-tight">Studio Neko</span>
        </Link>
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((l) =>
            l.type === "route" ? (
              <Link
                key={l.label}
                to={l.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {l.label}
              </Link>
            ) : (
              <a
                key={l.label}
                href={l.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {l.label}
              </a>
            ),
          )}
        </div>
        <div className="hidden md:block">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-teal px-4 py-2 text-sm font-semibold text-teal-foreground hover:opacity-90 transition"
          >
            Book a Free Call <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden p-2 text-foreground"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>
      {open && (
        <div className="md:hidden glass border-t border-border">
          <div className="px-5 py-4 flex flex-col gap-3">
            {NAV_LINKS.map((l) =>
              l.type === "route" ? (
                <Link
                  key={l.label}
                  to={l.href}
                  onClick={() => setOpen(false)}
                  className="text-foreground py-2"
                >
                  {l.label}
                </Link>
              ) : (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-foreground py-2"
                >
                  {l.label}
                </a>
              ),
            )}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-teal px-4 py-3 text-sm font-semibold text-teal-foreground"
            >
              Book a Free Call <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  const cols: Array<{
    heading: string;
    links: Array<{ label: string; href: string; type: "hash" | "route" }>;
  }> = [
    {
      heading: "Company",
      links: [
        { label: "About Us", href: "/about", type: "route" },
        { label: "Contact Us", href: "/contact", type: "route" },
        { label: "Work", href: "/#work", type: "hash" },
        { label: "Process", href: "/#process", type: "hash" },
      ],
    },
    {
      heading: "Services",
      links: [
        { label: "Website Development", href: "/#services", type: "hash" },
        { label: "Mobile Apps", href: "/#services", type: "hash" },
        { label: "Custom Software", href: "/#services", type: "hash" },
        { label: "Pricing", href: "/#pricing", type: "hash" },
      ],
    },
    {
      heading: "Legal",
      links: [
        { label: "Privacy Policy", href: "/privacy-policy", type: "route" },
        { label: "Terms & Conditions", href: "/terms-and-conditions", type: "route" },
      ],
    },
  ];
  return (
    <footer className="border-t border-border mt-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-14">
        <div className="grid md:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2">
              <CatLogo className="h-7 w-7 text-teal" />
              <span className="font-display text-lg font-bold">Studio Neko</span>
            </div>
            <p className="mt-3 text-sm text-muted-foreground max-w-sm">
              A Mumbai-based software agency building digital products for ambitious businesses.
            </p>
          </div>
          {cols.map((col) => (
            <div key={col.heading}>
              <div className="text-xs font-mono uppercase tracking-[0.2em] text-teal">
                {col.heading}
              </div>
              <ul className="mt-4 space-y-2 text-sm">
                {col.links.map((l) => (
                  <li key={l.label}>
                    {l.type === "route" ? (
                      <Link
                        to={l.href}
                        className="text-muted-foreground hover:text-foreground transition"
                      >
                        {l.label}
                      </Link>
                    ) : (
                      <a
                        href={l.href}
                        className="text-muted-foreground hover:text-foreground transition"
                      >
                        {l.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © 2026 Studio Neko. All rights reserved. Made with ☕ in Mumbai.
          </p>
          <div className="flex items-center gap-2">
            {[Instagram].map((Icon, i) => (
              <a
                key={i}
                href="https://www.instagram.com/studioneko_in/"
                target="_blank"
                aria-label="social"
                className="h-9 w-9 rounded-full border border-border grid place-items-center text-muted-foreground hover:text-teal hover:border-teal/40 transition"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <SiteNav />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}
