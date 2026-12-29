import { Compass, FileSpreadsheet, Layers, Code2, Rocket } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const steps = [
  {
    step: "01",
    title: "Discovery",
    description: "Understand client requirements, business goals, and target users.",
    icon: Compass,
  },
  {
    step: "02",
    title: "Planning",
    description: "Prepare project strategy, architecture, and content structure.",
    icon: FileSpreadsheet,
  },
  {
    step: "03",
    title: "Design",
    description: "Create user-friendly interfaces, visual hierarchy, and prototypes.",
    icon: Layers,
  },
  {
    step: "04",
    title: "Development",
    description: "Build, integrate, and thoroughly test the complete solution.",
    icon: Code2,
  },
  {
    step: "05",
    title: "Launch",
    description: "Deploy to production, verify performance, and hand over cleanly.",
    icon: Rocket,
  },
];

export function ProcessSection() {
  return (
    <section className="py-20 lg:py-24 bg-white/60 border-y border-[#1769F5]/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#1769F5]">
              How We Work
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#101B3C]">
              Our Work Process
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#71809E] leading-relaxed">
              A clear five-step workflow designed to take your idea from initial
              concept to a polished, production-ready launch.
            </p>
          </div>
        </Reveal>

        <div className="relative mt-14">
          {/* Desktop Connecting Line */}
          <div
            className="hidden lg:block absolute top-11 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-[#1769F5]/15 via-[#1769F5]/45 to-[#1769F5]/15"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {steps.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.step} delay={index * 0.06}>
                  <div className="relative surface-card rounded-2xl p-6 text-center h-full flex flex-col items-center">
                    <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1769F5] to-[#123DB8] text-white shadow-lg shadow-[#1769F5]/20">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className="mt-4 inline-block rounded-full bg-[#E8F0FF] px-3 py-0.5 text-[11px] font-bold tracking-wider text-[#1769F5]">
                      STEP {item.step}
                    </span>
                    <h3 className="mt-2.5 text-lg font-bold text-[#101B3C]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#71809E] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
