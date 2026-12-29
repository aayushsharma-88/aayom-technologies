import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: `Terms and Conditions governing the use of the ${siteConfig.name} website and digital agency services.`,
};

export default function TermsAndConditionsPage() {
  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="surface-card rounded-3xl p-8 sm:p-12 space-y-8">
          <div className="border-b border-[#1769F5]/10 pb-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#1769F5]">
              Legal
            </p>
            <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-[#101B3C]">
              Terms and Conditions
            </h1>
            <p className="mt-2 text-sm text-[#71809E]">
              Effective Date: January 1, 2026 — {siteConfig.name}
            </p>
          </div>

          <div className="space-y-6 text-sm sm:text-base leading-relaxed text-[#71809E]">
            <section className="space-y-2">
              <h2 className="text-xl font-bold text-[#101B3C]">
                1. Acceptance of Terms
              </h2>
              <p>
                By accessing and using the {siteConfig.name} website, you agree to
                comply with and be bound by these Terms and Conditions. If you do
                not agree with any part of these terms, please discontinue use of
                this website.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-[#101B3C]">
                2. Services &amp; Project Agreements
              </h2>
              <p>
                Information presented on this website regarding our services is for
                general informational purposes. All client projects, deliverables,
                timelines, and pricing are governed by separate written proposals or
                service agreements mutually approved by {siteConfig.name} and the
                client.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-[#101B3C]">
                3. Intellectual Property
              </h2>
              <p>
                All brand assets, logos, copy, layout designs, and source code
                displayed on this website belong to {siteConfig.name} or their
                respective project owners. Unauthorized reproduction, modification,
                or redistribution is prohibited.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-[#101B3C]">
                4. Limitation of Liability
              </h2>
              <p>
                {siteConfig.name} strives to ensure all information and external
                links on this website are accurate and up to date. However, we make
                no warranties regarding uninterrupted availability or third-party
                websites linked from our portfolio.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-[#101B3C]">
                5. Contact Information
              </h2>
              <p>
                For any questions regarding these Terms and Conditions, please
                contact{" "}
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="font-semibold text-[#1769F5] hover:underline"
                >
                  {siteConfig.contact.email}
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}
