import Link from "next/link";
import { ArrowUpRight, Instagram, Linkedin, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { legalNavItems, mainNavItems } from "@/config/navigation";
import { getActiveServices } from "@/config/services";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function Footer() {
  const activeServices = getActiveServices();

  return (
    <footer className="border-t border-[#1769F5]/10 bg-white/75 backdrop-blur-lg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo size="md" showTagline />
            <p className="text-sm leading-relaxed text-[#71809E] max-w-sm">
              Technology-driven digital agency crafting modern websites, custom web
              applications, and intuitive user experiences that move businesses forward.
            </p>
            <div className="flex flex-col items-start gap-2.5 pt-1">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[#F3F7FF] border border-[#1769F5]/15 px-3.5 py-2 text-xs font-medium text-[#101B3C] hover:border-[#1769F5]/40 hover:text-[#1769F5] transition-colors"
              >
                <Mail className="h-3.5 w-3.5 text-[#1769F5]" />
                {siteConfig.contact.email}
              </a>
              {siteConfig.contact.phone && (
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#F3F7FF] border border-[#1769F5]/15 px-3.5 py-2 text-xs font-medium text-[#101B3C] hover:border-[#1769F5]/40 hover:text-[#1769F5] transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 text-[#1769F5]" />
                  {siteConfig.contact.phone}
                </a>
              )}
              {siteConfig.contact.whatsappNumber && (
                <a
                  href={`https://wa.me/${siteConfig.contact.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#F3F7FF] border border-[#1769F5]/15 px-3.5 py-2 text-xs font-medium text-[#101B3C] hover:border-[#1769F5]/40 hover:text-[#1769F5] transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" />
                  WhatsApp: Chat with our team
                </a>
              )}
              <a
                href={siteConfig.contact.location.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-start gap-2 text-xs text-[#71809E] hover:text-[#1769F5] transition-colors leading-relaxed"
              >
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#1769F5] mt-0.5" />
                <span>{siteConfig.contact.location.fullAddress}</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#101B3C]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {mainNavItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#71809E] hover:text-[#1769F5] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#101B3C]">
              Services
            </h3>
            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5">
              {activeServices.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="text-sm text-[#71809E] hover:text-[#1769F5] transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect & Legal */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-[#101B3C]">
                Connect
              </h3>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <a
                    href={siteConfig.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-[#71809E] hover:text-[#1769F5] transition-colors"
                  >
                    <Linkedin className="h-4 w-4 text-[#1769F5]" />
                    LinkedIn
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                {siteConfig.social.instagram && (
                  <li>
                    <a
                      href={siteConfig.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-[#71809E] hover:text-[#1769F5] transition-colors"
                    >
                      <Instagram className="h-4 w-4 text-[#1769F5]" />
                      Instagram
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </li>
                )}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-[#101B3C]">
                Legal
              </h3>
              <ul className="mt-3 space-y-2">
                {legalNavItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-[#71809E] hover:text-[#1769F5] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 pt-8 border-t border-[#1769F5]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#71809E]">
          <p>{siteConfig.copyright}</p>
          <p className="font-medium text-[#101B3C]/70">
            {siteConfig.name} — {siteConfig.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
