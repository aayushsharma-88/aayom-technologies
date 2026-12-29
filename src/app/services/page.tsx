import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Layers } from "lucide-react";
import { getActiveServices } from "@/config/services";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { ProcessSection } from "@/components/sections/ProcessSection";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore AAYOM Technologies services: Business Website Development, Portfolio Websites, Landing Pages, Custom Web Applications, E-commerce, Website Redesign, and UI/UX Design.",
};

export default function ServicesPage() {
  const activeServices = getActiveServices();

  return (
    <>
      {/* Page Header */}
      <section className="ambient-grid pt-14 pb-16 lg:pt-20 lg:pb-20 border-b border-[#1769F5]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#1769F5]">
              Our Capabilities
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold text-[#101B3C] leading-tight">
              Digital Services Engineered for Modern Businesses
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#71809E]">
              Every solution at {siteConfig.name} is designed from the ground up for
              performance, clarity, responsiveness, and long-term scalability.
            </p>
          </div>
        </div>
      </section>

      {/* Detailed Services List */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          {activeServices.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.03}>
              <article
                id={service.slug}
                className="scroll-mt-28 surface-card rounded-3xl p-7 sm:p-10 lg:p-12"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  {/* Left: Icon, Title, Description, CTA */}
                  <div className="lg:col-span-5 space-y-5">
                    <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1769F5] to-[#123DB8] text-white shadow-lg shadow-[#1769F5]/20">
                      <ServiceIcon name={service.icon} className="h-7 w-7" />
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#101B3C]">
                      {service.title}
                    </h2>
                    <p className="text-base leading-relaxed text-[#71809E]">
                      {service.description}
                    </p>
                    <div className="pt-2">
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#1769F5] to-[#2454FF] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#1769F5]/20 transition-all hover:shadow-lg hover:-translate-y-0.5"
                      >
                        {service.ctaLabel}
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>

                  {/* Right: Benefits & Deliverables */}
                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="rounded-2xl bg-[#F3F7FF] border border-[#1769F5]/12 p-6">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-[#1769F5]">
                        Key Benefits
                      </h3>
                      <ul className="mt-4 space-y-3">
                        {service.benefits.map((benefit) => (
                          <li
                            key={benefit}
                            className="flex items-start gap-2.5 text-sm text-[#101B3C]/90"
                          >
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1769F5] mt-0.5" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl bg-[#E8F0FF]/55 border border-[#1769F5]/12 p-6">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-[#123DB8]">
                        Deliverables
                      </h3>
                      <ul className="mt-4 space-y-3">
                        {service.deliverables.map((deliverable) => (
                          <li
                            key={deliverable}
                            className="flex items-start gap-2.5 text-sm text-[#101B3C]/90"
                          >
                            <Layers className="h-4 w-4 shrink-0 text-[#2454FF] mt-0.5" />
                            <span>{deliverable}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <ProcessSection />
    </>
  );
}
