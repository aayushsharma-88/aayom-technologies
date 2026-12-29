import { ArrowUpRight, CheckCircle2, Code2, Globe, Linkedin, Terminal } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";

export function FounderSection() {
  const { founder } = siteConfig;

  return (
    <section
      id="founder"
      className="py-20 lg:py-24 bg-[#E8F0FF]/55 border-y border-[#1769F5]/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="surface-card rounded-3xl p-8 sm:p-10 lg:p-14 relative overflow-hidden">
            {/* Soft Ambient Accent */}
            <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#1769F5]/10 blur-3xl" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column: Introduction & Capabilities */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#E8F0FF] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#1769F5]">
                  <Terminal className="h-3.5 w-3.5" />
                  Personal Professional Identity
                </div>

                <div>
                  <h2 className="text-3xl sm:text-4xl font-bold text-[#101B3C]">
                    Meet the Developer Behind AAYOM
                  </h2>
                  <p className="mt-2 text-base font-medium text-[#1769F5]">
                    {founder.name} — {founder.role}
                  </p>
                </div>

                <p className="text-base leading-relaxed text-[#71809E]">
                  {founder.bio}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {founder.capabilities.map((capability) => (
                    <div
                      key={capability}
                      className="flex items-start gap-2.5 rounded-xl bg-[#F3F7FF] border border-[#1769F5]/10 p-3.5"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1769F5] mt-0.5" />
                      <span className="text-sm font-medium text-[#101B3C]">
                        {capability}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href={founder.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#1769F5] to-[#2454FF] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#1769F5]/20 transition-all duration-200 hover:shadow-lg hover:shadow-[#1769F5]/30 hover:-translate-y-0.5"
                  >
                    View My Portfolio
                    <ArrowUpRight className="h-4 w-4" />
                  </a>

                  <a
                    href={founder.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-white border border-[#1769F5]/20 px-5 py-3.5 text-sm font-semibold text-[#101B3C] transition-all duration-200 hover:border-[#1769F5]/45 hover:text-[#1769F5]"
                  >
                    <Linkedin className="h-4 w-4 text-[#1769F5]" />
                    LinkedIn Profile
                  </a>
                </div>
              </div>

              {/* Right Column: Personal Portfolio Preview Card */}
              <div className="lg:col-span-5">
                <a
                  href={founder.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block rounded-2xl bg-[#101B3C] p-6 sm:p-7 text-white shadow-2xl shadow-[#123DB8]/20 border border-[#1769F5]/30 transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#E8F0FF]/80">
                      <Globe className="h-3.5 w-3.5 text-[#1769F5]" />
                      aayush-portfolio.app.orvisai.com
                    </span>
                  </div>

                  <div className="mt-6 space-y-4">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1769F5]/20 border border-[#1769F5]/40 text-[#E8F0FF]">
                      <Code2 className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest text-[#1769F5]">
                        Personal Portfolio
                      </p>
                      <h3 className="mt-1 text-2xl font-bold text-white">
                        {founder.name}
                      </h3>
                      <p className="mt-2 text-sm text-white/75 leading-relaxed">
                        Explore personal engineering projects, technical stack, and
                        full-stack product experiments outside the agency showcase.
                      </p>
                    </div>
                    <div className="pt-3 flex items-center justify-between border-t border-white/10 text-sm font-semibold text-[#E8F0FF] group-hover:text-white">
                      <span>Open Personal Portfolio</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
