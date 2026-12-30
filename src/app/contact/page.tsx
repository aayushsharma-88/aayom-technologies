import type { Metadata } from "next";
import { ArrowUpRight, Instagram, Linkedin, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ContactForm } from "@/components/sections/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Have an idea? Let's build it. Contact AAYOM Technologies for business websites, custom web applications, e-commerce, and UI/UX design.",
};

export default function ContactPage() {
  return (
    <>
      {/* Page Header */}
      <section className="ambient-grid pt-14 pb-14 lg:pt-20 lg:pb-16 border-b border-[#1769F5]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#1769F5]">
              Contact {siteConfig.name}
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold text-[#101B3C] leading-tight">
              Have an Idea? Let&apos;s Build It.
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#71809E]">
              Share your project requirements using the form below or reach out
              directly via our official email, phone, WhatsApp, or LinkedIn.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Info Column */}
            <div className="lg:col-span-4 space-y-6">
              <div className="surface-card rounded-3xl p-7 space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-[#101B3C]">
                    Direct Channels
                  </h2>
                  <p className="mt-2 text-sm text-[#71809E] leading-relaxed">
                    Prefer to reach out directly? Use our official email, phone,
                    WhatsApp, or connect on LinkedIn.
                  </p>
                </div>

                <div className="space-y-4">
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="flex items-start gap-3.5 rounded-2xl bg-[#F3F7FF] border border-[#1769F5]/15 p-4 hover:border-[#1769F5]/40 transition-colors group"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1769F5] text-white">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#71809E]">
                        Official Email
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-[#101B3C] group-hover:text-[#1769F5] break-all">
                        {siteConfig.contact.email}
                      </p>
                    </div>
                  </a>

                  {siteConfig.contact.phone && (
                    <a
                      href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                      className="flex items-start gap-3.5 rounded-2xl bg-[#F3F7FF] border border-[#1769F5]/15 p-4 hover:border-[#1769F5]/40 transition-colors group"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1769F5] text-white">
                        <Phone className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#71809E]">
                          Phone
                        </p>
                        <p className="mt-0.5 text-sm font-semibold text-[#101B3C] group-hover:text-[#1769F5]">
                          {siteConfig.contact.phone}
                        </p>
                      </div>
                    </a>
                  )}

                  {siteConfig.contact.whatsappNumber && (
                    <a
                      href={`https://wa.me/${siteConfig.contact.whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-3.5 rounded-2xl bg-[#F3F7FF] border border-[#1769F5]/15 p-4 hover:border-[#1769F5]/40 transition-colors group"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#25D366] text-white">
                        <MessageCircle className="h-5 w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#71809E]">
                          WhatsApp
                        </p>
                        <p className="mt-0.5 inline-flex items-center gap-1 text-sm font-semibold text-[#101B3C] group-hover:text-[#1769F5]">
                          Chat with our team
                          <ArrowUpRight className="h-4 w-4" />
                        </p>
                      </div>
                    </a>
                  )}

                  <a
                    href={siteConfig.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3.5 rounded-2xl bg-[#F3F7FF] border border-[#1769F5]/15 p-4 hover:border-[#1769F5]/40 transition-colors group"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#123DB8] text-white">
                      <Linkedin className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#71809E]">
                        LinkedIn
                      </p>
                      <p className="mt-0.5 inline-flex items-center gap-1 text-sm font-semibold text-[#101B3C] group-hover:text-[#1769F5]">
                        Aayush Sharma
                        <ArrowUpRight className="h-4 w-4" />
                      </p>
                    </div>
                  </a>

                  {siteConfig.social.instagram && (
                    <a
                      href={siteConfig.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-3.5 rounded-2xl bg-[#F3F7FF] border border-[#1769F5]/15 p-4 hover:border-[#1769F5]/40 transition-colors group"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2454FF] text-white">
                        <Instagram className="h-5 w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#71809E]">
                          Instagram
                        </p>
                        <p className="mt-0.5 inline-flex items-center gap-1 text-sm font-semibold text-[#101B3C] group-hover:text-[#1769F5]">
                          @aayomtechnologies
                          <ArrowUpRight className="h-4 w-4" />
                        </p>
                      </div>
                    </a>
                  )}

                  <a
                    href={siteConfig.contact.location.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3.5 rounded-2xl bg-[#F3F7FF] border border-[#1769F5]/15 p-4 hover:border-[#1769F5]/40 transition-colors group"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1769F5]/10 text-[#1769F5]">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#71809E]">
                        Office Location
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-[#101B3C] group-hover:text-[#1769F5] leading-relaxed">
                        {siteConfig.contact.location.fullAddress}
                      </p>
                    </div>
                  </a>
                </div>

                <div className="pt-4 border-t border-[#1769F5]/10 flex items-start gap-3 text-xs text-[#71809E]">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#1769F5] mt-0.5" />
                  <p className="leading-relaxed">
                    Your inquiry details are sent securely to{" "}
                    <span className="font-medium text-[#101B3C]">
                      {siteConfig.contact.email}
                    </span>{" "}
                    and are never shared with third parties.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Form Column */}
            <div className="lg:col-span-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
