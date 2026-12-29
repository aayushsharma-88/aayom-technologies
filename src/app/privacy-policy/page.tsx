import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.name}. Learn how we collect, use, and protect your inquiry information.`,
};

export default function PrivacyPolicyPage() {
  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="surface-card rounded-3xl p-8 sm:p-12 space-y-8">
          <div className="border-b border-[#1769F5]/10 pb-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#1769F5]">
              Legal
            </p>
            <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-[#101B3C]">
              Privacy Policy
            </h1>
            <p className="mt-2 text-sm text-[#71809E]">
              Effective Date: January 1, 2026 — {siteConfig.name}
            </p>
          </div>

          <div className="space-y-6 text-sm sm:text-base leading-relaxed text-[#71809E]">
            <section className="space-y-2">
              <h2 className="text-xl font-bold text-[#101B3C]">
                1. Information We Collect
              </h2>
              <p>
                When you submit a project inquiry through our website,{" "}
                {siteConfig.name} collects only the information you voluntarily
                provide, including your full name, business name (optional), email
                address, phone number (optional), selected service, estimated
                budget, and project description.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-[#101B3C]">
                2. How We Use Your Information
              </h2>
              <p>
                We use the information you provide strictly to respond to your
                project inquiries, evaluate project requirements, communicate with
                you regarding potential or active engagements, and improve our
                digital services.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-[#101B3C]">
                3. Data Sharing &amp; Security
              </h2>
              <p>
                We do not sell, rent, or trade your personal or business
                information to third parties. Inquiry submissions are transmitted
                over encrypted connections and delivered directly to our official
                email inbox ({siteConfig.contact.email}).
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-[#101B3C]">
                4. External Links
              </h2>
              <p>
                Our website contains links to live portfolio projects and external
                platforms (such as LinkedIn and personal portfolio sites). We are
                not responsible for the privacy practices or content of external
                websites.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-[#101B3C]">
                5. Your Rights &amp; Contact
              </h2>
              <p>
                You may request access to, correction of, or deletion of your
                inquiry data at any time by contacting us at{" "}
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
