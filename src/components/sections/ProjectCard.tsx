"use client";

import Image from "next/image";
import { ArrowUpRight, CheckCircle2, ExternalLink } from "lucide-react";
import type { PortfolioProject } from "@/config/portfolio";
import { Reveal } from "@/components/ui/Reveal";

interface ProjectCardProps {
  project: PortfolioProject;
  index?: number;
  detailed?: boolean;
}

export function ProjectCard({
  project,
  index = 0,
  detailed = false,
}: ProjectCardProps) {
  return (
    <Reveal delay={index * 0.06}>
      <article className="group surface-card surface-card-hover rounded-3xl overflow-hidden flex flex-col h-full">
        {/* Large Screenshot Preview */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E8F0FF] border-b border-[#1769F5]/10">
          <Image
            src={project.screenshot}
            alt={project.screenshotAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101B3C]/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute top-4 left-4">
            <span className="inline-flex items-center rounded-full bg-white/92 backdrop-blur-md px-3.5 py-1.5 text-xs font-semibold text-[#1769F5] shadow-sm border border-[#1769F5]/15">
              {project.category}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-xl sm:text-2xl font-bold text-[#101B3C] group-hover:text-[#1769F5] transition-colors">
              {project.title}
            </h3>
          </div>

          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#71809E]">
            {project.overview}
          </p>

          {/* Technologies */}
          <div className="mt-5 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-lg bg-[#F3F7FF] border border-[#1769F5]/12 px-2.5 py-1 text-xs font-medium text-[#101B3C]/85"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Key Features (always shown on detailed view, compact on summary) */}
          <ul className="mt-5 space-y-2 border-t border-[#1769F5]/10 pt-5">
            {(detailed ? project.keyFeatures : project.keyFeatures.slice(0, 3)).map(
              (feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-sm text-[#101B3C]/85"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1769F5] mt-0.5" />
                  <span>{feature}</span>
                </li>
              )
            )}
          </ul>

          {/* Additional Demo (e.g., Nettles Café India for Madhurima Bakers) */}
          {project.additionalDemo && (
            <div className="mt-6 rounded-2xl bg-[#F3F7FF] border border-[#1769F5]/15 p-4">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="relative h-20 w-full sm:w-32 shrink-0 overflow-hidden rounded-xl border border-[#1769F5]/15 bg-white">
                  <Image
                    src={project.additionalDemo.screenshot}
                    alt={project.additionalDemo.screenshotAlt}
                    fill
                    sizes="160px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1769F5]">
                    Secondary Preview Link
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#101B3C]">
                    {project.additionalDemo.title}
                  </p>
                  <p className="mt-1 text-xs text-[#71809E] leading-relaxed">
                    {project.additionalDemo.description}
                  </p>
                  <a
                    href={project.additionalDemo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1769F5] hover:text-[#123DB8] transition-colors"
                  >
                    Preview Secondary Demo
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* Primary CTA */}
          <div className="mt-auto pt-6">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#1769F5] to-[#2454FF] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-[#1769F5]/20 transition-all duration-200 hover:shadow-lg hover:shadow-[#1769F5]/30 hover:-translate-y-0.5"
            >
              View Live Project
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
