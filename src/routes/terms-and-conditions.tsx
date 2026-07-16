import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site-chrome";

export const Route = createFileRoute("/terms-and-conditions")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions — Studio Neko" },
      { name: "description", content: "Terms and conditions for using the Studio Neko website and engaging our web, mobile app and custom software development services." },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Terms & Conditions — Studio Neko" },
      { property: "og:description", content: "Terms governing use of the Studio Neko website and services." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/terms-and-conditions" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/terms-and-conditions" }],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <SiteLayout>
      <section className="pt-32 pb-16 sm:pt-40">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-teal">
            <span className="h-px w-8 bg-teal" /> Legal
          </div>
          <h1 className="mt-5 font-display text-4xl sm:text-5xl font-bold tracking-tight">Terms &amp; Conditions</h1>
          <p className="mt-4 text-sm text-muted-foreground">Last updated: 16 July 2026</p>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-6 text-muted-foreground leading-relaxed">
          <p>
            These Terms &amp; Conditions ("Terms") govern your use of the Studio Neko website and
            any services we provide. By accessing the site or engaging our services you agree to
            these Terms.
          </p>

          <h2 className="font-display text-2xl font-semibold text-foreground pt-4">1. About us</h2>
          <p>
            Studio Neko is a website and mobile app development company based in Mumbai,
            Maharashtra, India, offering design, engineering and custom software services.
          </p>

          <h2 className="font-display text-2xl font-semibold text-foreground pt-4">2. Use of the website</h2>
          <p>
            You agree to use the website lawfully and not to attempt to disrupt, reverse engineer
            or gain unauthorised access to any part of the site or its underlying systems.
          </p>

          <h2 className="font-display text-2xl font-semibold text-foreground pt-4">3. Engagements and quotes</h2>
          <p>
            Any project proposal, scope of work or price we share is an invitation to discuss and
            not a binding offer until confirmed in a signed statement of work or service agreement.
          </p>

          <h2 className="font-display text-2xl font-semibold text-foreground pt-4">4. Payment</h2>
          <p>
            Project fees, milestones and payment terms are set out in the individual statement of
            work for each engagement. Invoices are payable per the terms stated on the invoice.
          </p>

          <h2 className="font-display text-2xl font-semibold text-foreground pt-4">5. Intellectual property</h2>
          <p>
            All content on this website — including text, graphics, logos and code samples — is
            owned by Studio Neko unless otherwise noted. Client deliverables are transferred per
            the individual service agreement upon full payment.
          </p>

          <h2 className="font-display text-2xl font-semibold text-foreground pt-4">6. Third-party services</h2>
          <p>
            Projects may depend on third-party platforms, APIs and hosting providers. We are not
            responsible for outages, changes or issues caused by those third parties.
          </p>

          <h2 className="font-display text-2xl font-semibold text-foreground pt-4">7. Limitation of liability</h2>
          <p>
            To the maximum extent permitted by law, Studio Neko will not be liable for indirect,
            incidental or consequential damages arising from your use of the website or our
            services. Our total liability for any claim is limited to the amount you paid us for
            the specific engagement giving rise to the claim.
          </p>

          <h2 className="font-display text-2xl font-semibold text-foreground pt-4">8. Confidentiality</h2>
          <p>
            We treat all client information as confidential and only share it with team members
            or partners who need it to deliver your project.
          </p>

          <h2 className="font-display text-2xl font-semibold text-foreground pt-4">9. Governing law</h2>
          <p>
            These Terms are governed by the laws of India. Any disputes will be resolved in the
            courts of Mumbai, Maharashtra.
          </p>

          <h2 className="font-display text-2xl font-semibold text-foreground pt-4">10. Changes</h2>
          <p>
            We may update these Terms occasionally. Continued use of the website after changes
            constitutes acceptance of the updated Terms.
          </p>

          <h2 className="font-display text-2xl font-semibold text-foreground pt-4">11. Contact</h2>
          <p>
            Questions? Reach us at <span className="text-foreground">hello@studioneko.in</span>.
          </p>
        </div>
      </section>
    </SiteLayout>
  );
}
