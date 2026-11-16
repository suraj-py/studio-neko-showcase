import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState, type FormEvent } from "react";
import { SiteLayout } from "@/components/site-chrome";
import { ArrowRight, Check, Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import emailjs from "@emailjs/browser";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Studio Neko — Website & Mobile App Development Company in Mumbai" },
      {
        name: "description",
        content:
          "Get in touch with Studio Neko, a Mumbai-based website and mobile app development company. Book a free discovery call — we respond within 24 hours.",
      },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Contact Studio Neko — Mumbai Software Agency" },
      {
        property: "og:description",
        content:
          "Book a free 30-minute discovery call with Studio Neko. Custom web, mobile and software development from Mumbai.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/contact" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Contact Studio Neko" },
      { name: "twitter:description", content: "Book a free discovery call with our Mumbai team." },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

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
          <textarea name={name} required={required} rows={5} className={cls} />
        ) : (
          <input type={type} name={name} required={required} className={cls} />
        )}
      </div>
    </label>
  );
}

function ContactPage() {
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
    <SiteLayout>
      <section className="relative pt-32 pb-12 sm:pt-40 sm:pb-16">
        <div className="absolute inset-0 grid-bg opacity-30 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-teal">
            <span className="h-px w-8 bg-teal" /> Contact Us
          </div>
          <h1 className="mt-5 font-display text-5xl sm:text-6xl font-bold leading-[1.05] tracking-tight">
            Let's build something <span className="text-teal italic">great</span> together.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl">
            Book a free 30-minute discovery call — no commitment, no pressure. Just a conversation
            about what you want to build.
          </p>
        </div>
      </section>

      <section className="pb-24 sm:pb-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3 rounded-3xl border border-border bg-card p-7 sm:p-10">
            {sent ? (
              <div className="text-center py-16">
                <div className="mx-auto h-14 w-14 rounded-full bg-teal/15 grid place-items-center text-teal">
                  <Check className="h-7 w-7" />
                </div>
                <h2 className="mt-5 font-display text-2xl font-bold">Got it. Talk soon.</h2>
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
          <aside className="lg:col-span-2 space-y-3">
            {[
              [Mail, "hello.studioneko@gmail.com"],
              [Phone, "+91 7208189180"],
              [MapPin, "Mumbai, Maharashtra, India"],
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
              <div className="mt-1 text-muted-foreground">
                We respond within 24 hours, Monday to Friday.
              </div>
            </div>
          </aside>
        </div>
      </section>
    </SiteLayout>
  );
}
