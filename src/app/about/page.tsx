import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Compass, Eye, Lightbulb } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { FounderSection } from "@/components/sections/FounderSection";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about AAYOM Technologies — our mission, vision, approach, and commitment to building modern websites and web applications.",
};

const pillars = [
  {
    icon: Compass,
    title: "Our Mission",
    description:
      "To empower businesses and creators with modern, reliable, and thoughtfully engineered digital products that simplify operations, strengthen brand trust, and drive measurable growth.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description:
      "To be a trusted technology partner recognized for combining clean software engineering, intuitive design, and forward-thinking digital solutions.",
  },
  {
    icon: Lightbulb,
    title: "Our Approach",
    description:
      "We combine creativity, modern technology, and practical problem-solving. Every project begins with understanding real business needs before crafting clean, scalable, and user-focused solutions.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Page Header */}
      <section className="ambient-grid pt-14 pb-16 lg:pt-20 lg:pb-20 border-b border-[#1769F5]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#1769F5]">
              About {siteConfig.name}
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold text-[#101B3C] leading-tight">
              Technology Meets Imagination.
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#71809E]">
              AAYOM Technologies is a technology-driven digital agency focused on
              creating modern websites, powerful web applications and innovative
              digital experiences.
            </p>
            <p className="text-base sm:text-lg leading-relaxed text-[#71809E]">
              We believe technology should solve real problems, simplify business
              operations and help organisations grow. Our approach combines
              creativity, technology and practical problem-solving to deliver
              meaningful digital solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Approach */}
      <section className="py-20 lg:py-24 bg-white/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {pillars.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={index * 0.06}>
                  <div className="surface-card surface-card-hover rounded-3xl p-8 h-full flex flex-col">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1769F5] to-[#123DB8] text-white shadow-md shadow-[#1769F5]/20">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h2 className="mt-6 text-2xl font-bold text-[#101B3C]">
                      {item.title}
                    </h2>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#71809E]">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose AAYOM */}
      <WhyChooseSection />

      {/* Founder & Developer */}
      <FounderSection />

      {/* Bottom CTA */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <div className="surface-card rounded-3xl p-8 sm:p-12 max-w-3xl mx-auto">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#101B3C]">
                Ready to Build Something Meaningful?
              </h2>
              <p className="mt-3 text-base text-[#71809E]">
                Tell us about your project goals and let&apos;s explore how AAYOM
                Technologies can bring your vision to life.
              </p>
              <div className="mt-6">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#1769F5] to-[#2454FF] px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#1769F5]/25 hover:shadow-lg transition-all"
                >
                  Start Your Project
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
