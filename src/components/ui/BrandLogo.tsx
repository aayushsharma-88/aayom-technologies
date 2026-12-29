import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
  className?: string;
}

export function BrandLogo({
  size = "md",
  showTagline = false,
  className = "",
}: BrandLogoProps) {
  const dimensions =
    size === "sm"
      ? { width: 44, height: 30, container: "w-11 h-[30px]" }
      : size === "lg"
        ? { width: 72, height: 48, container: "w-[72px] h-12" }
        : { width: 54, height: 36, container: "w-[54px] h-9" };

  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1769F5] rounded-xl ${className}`}
      aria-label={`${siteConfig.name} Home`}
    >
      <div
        className={`relative shrink-0 overflow-hidden rounded-lg border border-[#1769F5]/20 bg-[#050B18] shadow-sm transition-transform duration-300 group-hover:scale-[1.03] ${dimensions.container}`}
      >
        <Image
          src={siteConfig.logo.src}
          alt={siteConfig.logo.alt}
          width={dimensions.width * 2}
          height={dimensions.height * 2}
          className="h-full w-full object-cover object-center"
          priority
        />
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-heading text-base sm:text-lg font-bold tracking-tight text-[#101B3C]">
          AAYOM{" "}
          <span className="font-semibold text-[#1769F5]">TECHNOLOGIES</span>
        </span>
        {showTagline && (
          <span className="mt-1 text-[11px] font-medium tracking-wide text-[#71809E]">
            {siteConfig.tagline}
          </span>
        )}
      </div>
    </Link>
  );
}
