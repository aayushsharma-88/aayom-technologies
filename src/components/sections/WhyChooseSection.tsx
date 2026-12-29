import {
  Cpu,
  Gauge,
  Layout,
  MessageSquare,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const pillars = [
  {
    icon: Cpu,
    title: "Modern Technology",
    description:
      "We build with proven, modern frameworks like Next.js, React, and TypeScript to ensure long-term maintainability and speed.",
  },
  {
    icon: Layout,
    title: "User-Focused Design",
    description:
      "Every layout, interaction, and typographic choice is crafted around clarity, usability, and effortless navigation for your visitors.",
  },
  {
    icon: Smartphone,
    title: "Responsive Development",
    description:
      "Your website adapts seamlessly across desktop monitors, laptops, tablets, Android devices, and iPhones without compromise.",
  },
  {
    icon: Gauge,
    title: "Performance-Oriented Solutions",
    description:
      "Optimized assets, clean markup, and lightweight animations keep pages fast and responsive under real-world network conditions.",
  },
  {
    icon: MessageSquare,
    title: "Transparent Communication",
    description:
      "Clear milestones, honest technical guidance, and direct collaboration from initial discovery through final launch.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable Project Delivery",
    description:
      "Structured testing, cross-device verification, and clean deployment practices so your digital product launches with confidence.",
  },
];

export function WhyChooseSection() {
  return (
    <section className="py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#1769F5]">
              Our Standards
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#101B3C]">
              Why Choose AAYOM
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#71809E] leading-relaxed">
              We combine engineering discipline with thoughtful design to deliver
              digital products businesses can rely on.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.title} delay={index * 0.05}>
                <div className="surface-card surface-card-hover rounded-2xl p-7 h-full flex flex-col">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8F0FF] text-[#1769F5]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-[#101B3C]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#71809E]">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
