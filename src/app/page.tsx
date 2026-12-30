import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, MapPin, MessageCircle, Phone, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getActiveServices } from "@/config/services";
import { portfolioProjects } from "@/config/portfolio";
import { HeroVisual } from "@/components/ui/HeroVisual";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { FounderSection } from "@/components/sections/FounderSection";

export const metadata: Metadata = {
  title: `${siteConfig.name} | ${siteConfig.tagline}`,
  description:
    "At AAYOM, we transform ideas into powerful digital experiences through modern web development, innovative technology, and intelligent solutions.",
};

export default function HomePage() {
  const activeServices = getActiveServices();

  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden ambient-grid pt-12 pb-20 lg:pt-20 lg:pb-28">
        {/* Soft Ambient Blue Glows */}
        <div
          className="pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-[#1769F5]/10 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-[#2454FF]/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            <div className="lg:col-span-7 space-y-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/90 border border-[#1769F5]/15 px-4 py-2 text-xs font-semibold tracking-wide text-[#1769F5] shadow-sm">
                <Sparkles className="h-3.5 w-3.5" />
                {siteConfig.name} — {siteConfig.tagline}
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.1] tracking-tight text-[#101B3C]">
                Building Digital Experiences That Move Businesses Forward.
              </h1>

              <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-[#71809E]">
                At AAYOM, we transform ideas into powerful digital experiences through
                modern web development, innovative technology and intelligent
                solutions.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#1769F5] to-[#2454FF] px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-[#1769F5]/25 transition-all duration-200 hover:shadow-xl hover:shadow-[#1769F5]/35 hover:-translate-y-0.5"
                >
                  Start Your Project
                  <ArrowUpRight className="h-4 w-4" />
                </Link>

                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-2 rounded-xl bg-white/90 border border-[#1769F5]/20 px-7 py-4 text-sm font-semibold text-[#101B3C] shadow-sm transition-all duration-200 hover:border-[#1769F5]/45 hover:text-[#1769F5] hover:-translate-y-0.5"
                >
                  Explore Our Work
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HeroVisual />
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT AAYOM */}
      <section className="py-20 lg:py-24 bg-white/65 border-y border-[#1769F5]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-5 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#1769F5]">
                  About AAYOM
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#101B3C]">
                  Technology Meets Imagination.
                </h2>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-[#1769F5] hover:text-[#123DB8] transition-colors"
                >
                  Learn more about our vision &amp; approach
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="lg:col-span-7 space-y-4 text-base sm:text-lg leading-relaxed text-[#71809E]">
                <p>
                  AAYOM Technologies is a technology-driven digital agency focused on
                  creating modern websites, powerful web applications and innovative
                  digital experiences.
                </p>
                <p>
                  We believe technology should solve real problems, simplify business
                  operations and help organisations grow.
                </p>
                <p>
                  Our approach combines creativity, technology and practical
                  problem-solving to deliver meaningful digital solutions.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. SERVICES OVERVIEW */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#1769F5]">
                  What We Do
                </p>
                <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#101B3C]">
                  Digital Services Built for Growth
                </h2>
                <p className="mt-4 text-base sm:text-lg text-[#71809E] leading-relaxed">
                  From high-converting business websites to custom web applications,
                  we craft tailored solutions engineered for modern businesses.
                </p>
              </div>
              <Link
                href="/services"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white border border-[#1769F5]/20 px-5 py-3 text-sm font-semibold text-[#101B3C] hover:border-[#1769F5]/45 hover:text-[#1769F5] transition-colors"
              >
                View All Services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeServices.map((service, index) => (
              <Reveal key={service.id} delay={index * 0.04}>
                <div className="surface-card surface-card-hover rounded-2xl p-7 h-full flex flex-col">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8F0FF] text-[#1769F5]">
                    <ServiceIcon name={service.icon} />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-[#101B3C]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#71809E] flex-1">
                    {service.shortDescription}
                  </p>
                  <div className="mt-5 pt-4 border-t border-[#1769F5]/10">
                    <Link
                      href={`/services#${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1769F5] hover:text-[#123DB8] transition-colors"
                    >
                      Explore Service
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED PROJECTS */}
      <section className="py-20 lg:py-24 bg-[#E8F0FF]/45 border-y border-[#1769F5]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#1769F5]">
                  Selected Work
                </p>
                <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#101B3C]">
                  Featured Agency Projects
                </h2>
                <p className="mt-4 text-base sm:text-lg text-[#71809E] leading-relaxed">
                  Real-world digital platforms and business websites engineered with
                  precision, clarity, and modern web architecture.
                </p>
              </div>
              <Link
                href="/portfolio"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white border border-[#1769F5]/20 px-5 py-3 text-sm font-semibold text-[#101B3C] hover:border-[#1769F5]/45 hover:text-[#1769F5] transition-colors"
              >
                Full Portfolio
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {portfolioProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE AAYOM */}
      <WhyChooseSection />

      {/* 6. OUR WORK PROCESS */}
      <ProcessSection />

      {/* 7. FOUNDER & DEVELOPER */}
      <FounderSection />

      {/* 8. CONTACT CTA & LOCATION */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#101B3C] via-[#123DB8] to-[#1769F5] p-8 sm:p-12 lg:p-16 text-white shadow-2xl shadow-[#123DB8]/25">
              <div
                className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-white/10 blur-3xl"
                aria-hidden="true"
              />
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                <div className="lg:col-span-7 space-y-6">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#E8F0FF]/80">
                    Start a Conversation
                  </p>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
                    Have an Idea? Let&apos;s Build It.
                  </h2>
                  <p className="text-base sm:text-lg text-[#E8F0FF]/85 leading-relaxed">
                    Whether you need a modern business website, a custom web
                    application, or a complete digital redesign, let&apos;s turn your
                    vision into reality.
                  </p>
                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 text-sm font-semibold text-[#101B3C] shadow-lg transition-all duration-200 hover:bg-[#E8F0FF] hover:-translate-y-0.5"
                    >
                      Start Your Project
                      <ArrowUpRight className="h-4 w-4 text-[#1769F5]" />
                    </Link>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                    >
                      <Mail className="h-4 w-4" />
                      {siteConfig.contact.email}
                    </a>
                    {siteConfig.contact.phone && (
                      <a
                        href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                        className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                      >
                        <Phone className="h-4 w-4" />
                        {siteConfig.contact.phone}
                      </a>
                    )}
                    {siteConfig.contact.whatsappNumber && (
                      <a
                        href={`https://wa.me/${siteConfig.contact.whatsappNumber}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Chat with our team
                      </a>
                    )}
                  </div>
                </div>

                {/* Location Card */}
                <div className="lg:col-span-5">
                  <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-5 sm:p-6 space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
                        <MapPin className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#E8F0FF]/80">
                          Our Location
                        </p>
                        <p className="mt-1 text-sm font-medium text-white leading-relaxed">
                          {siteConfig.contact.location.fullAddress}
                        </p>
                      </div>
                    </div>

                    <div className="overflow-hidden rounded-xl border border-white/15 bg-[#101B3C]/40 aspect-[16/9]">
                      <iframe
                        title="AAYOM Technologies Location Map"
                        src={siteConfig.contact.location.googleMapsEmbedUrl}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="h-full w-full border-0"
                      />
                    </div>

                    <a
                      href={siteConfig.contact.location.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#E8F0FF] transition-colors"
                    >
                      Get Directions on Google Maps
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
