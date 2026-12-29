import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { portfolioProjects } from "@/config/portfolio";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { FounderSection } from "@/components/sections/FounderSection";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Explore featured projects built by AAYOM Technologies including AKAYAM AI, FORMIQ, KING GYM, and Madhurima Bakers.",
};

export default function PortfolioPage() {
  return (
    <>
      {/* Page Header */}
      <section className="ambient-grid pt-14 pb-16 lg:pt-20 lg:pb-20 border-b border-[#1769F5]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#1769F5]">
              Our Portfolio
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold text-[#101B3C] leading-tight">
              Genuine Digital Products &amp; Client Experiences
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#71809E]">
              Every project below is a live web platform or business website.
              Explore the interfaces, capabilities, and live deployments directly.
            </p>
          </div>
        </div>
      </section>

      {/* Primary Agency Projects Grid */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {portfolioProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                detailed
              />
            ))}
          </div>
        </div>
      </section>

      {/* Separate Founder / Personal Portfolio Section */}
      <FounderSection />

      {/* Bottom CTA */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <div className="surface-card rounded-3xl p-8 sm:p-12 max-w-3xl mx-auto">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#101B3C]">
                Have an Idea? Let&apos;s Build It.
              </h2>
              <p className="mt-3 text-base text-[#71809E]">
                Partner with AAYOM Technologies to launch your next website or
                custom web application.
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
