import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site-chrome";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Studio Neko" },
      { name: "description", content: "Read the privacy policy for Studio Neko, a Mumbai-based website and mobile app development company. Learn how we collect, use and protect your data." },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Privacy Policy — Studio Neko" },
      { property: "og:description", content: "How Studio Neko collects, uses and protects your personal information." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/privacy-policy" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/privacy-policy" }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <SiteLayout>
      <section className="pt-32 pb-16 sm:pt-40">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-teal">
            <span className="h-px w-8 bg-teal" /> Legal
          </div>
          <h1 className="mt-5 font-display text-4xl sm:text-5xl font-bold tracking-tight">Privacy Policy</h1>
          <p className="mt-4 text-sm text-muted-foreground">Last updated: 16 July 2026</p>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-6 text-muted-foreground leading-relaxed">
          <p>
            This page is maintained by Studio Neko ("we", "us", "our") to explain how we collect,
            use and protect information when you visit our website or engage us for web, mobile
            or software development services.
          </p>

          <h2 className="font-display text-2xl font-semibold text-foreground pt-4">1. Information we collect</h2>
          <p>
            We collect information you voluntarily provide through our contact forms — such as
            your name, business name, email address, phone number and project details. We also
            collect basic technical information (browser, device type, referring pages) through
            standard server logs.
          </p>

          <h2 className="font-display text-2xl font-semibold text-foreground pt-4">2. How we use your information</h2>
          <p>We use the information you share to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Respond to your enquiries and provide project proposals.</li>
            <li>Deliver, invoice and support the services you have engaged us for.</li>
            <li>Improve our website, content and internal operations.</li>
            <li>Comply with legal obligations that apply to our business.</li>
          </ul>

          <h2 className="font-display text-2xl font-semibold text-foreground pt-4">3. Cookies and analytics</h2>
          <p>
            We may use privacy-respecting analytics to understand how visitors use our site. These
            tools use small identifiers (such as cookies) to measure aggregated traffic. You can
            disable cookies in your browser settings at any time.
          </p>

          <h2 className="font-display text-2xl font-semibold text-foreground pt-4">4. Sharing your information</h2>
          <p>
            We do not sell your personal information. We share it only with trusted service
            providers (for example, email or hosting providers) that help us operate the business,
            and only to the extent necessary. We may also disclose information when required by law.
          </p>

          <h2 className="font-display text-2xl font-semibold text-foreground pt-4">5. Data retention</h2>
          <p>
            We retain project and contact information for as long as needed to provide our
            services, meet legal or tax obligations, and resolve disputes. You may request
            deletion at any time by writing to us.
          </p>

          <h2 className="font-display text-2xl font-semibold text-foreground pt-4">6. Your rights</h2>
          <p>
            Subject to applicable law, you may request access to, correction of, or deletion of
            your personal information. To exercise these rights, contact us at
            <span className="text-foreground"> hello@studioneko.in</span>.
          </p>

          <h2 className="font-display text-2xl font-semibold text-foreground pt-4">7. Security</h2>
          <p>
            We take reasonable technical and organisational measures to protect the information
            you share with us. However, no method of transmission over the internet is 100% secure.
          </p>

          <h2 className="font-display text-2xl font-semibold text-foreground pt-4">8. Updates to this policy</h2>
          <p>
            We may update this Privacy Policy from time to time. Updates will be posted on this
            page with a revised "last updated" date.
          </p>

          <h2 className="font-display text-2xl font-semibold text-foreground pt-4">9. Contact</h2>
          <p>
            Questions about this policy? Reach us at
            <span className="text-foreground"> hello@studioneko.in</span> or by post at Studio Neko,
            Mumbai, Maharashtra, India.
          </p>
        </div>
      </section>
    </SiteLayout>
  );
}
