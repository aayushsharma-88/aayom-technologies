"use client";

import { motion } from "framer-motion";
import { Code2, Cpu, Globe, Layers, ShieldCheck, Sparkles } from "lucide-react";

export function HeroVisual() {
  return (
    <div
      className="relative mx-auto w-full max-w-[540px] aspect-square flex items-center justify-center select-none"
      aria-hidden="true"
    >
      {/* Ambient Soft Blue Lighting */}
      <div className="absolute inset-6 rounded-full bg-gradient-to-tr from-[#1769F5]/20 via-[#2454FF]/12 to-[#E8F0FF]/60 blur-3xl" />
      <div className="absolute top-10 right-10 h-44 w-44 rounded-full bg-[#2454FF]/15 blur-2xl" />
      <div className="absolute bottom-10 left-8 h-40 w-40 rounded-full bg-[#123DB8]/15 blur-2xl" />

      {/* Outer Geometric Orbital Ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
        className="absolute inset-6 rounded-full border border-dashed border-[#1769F5]/20"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 64, repeat: Infinity, ease: "linear" }}
        className="absolute inset-14 rounded-full border border-[#2454FF]/15"
      />

      {/* Central 3D Layered Glassmorphic Core */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-[76%] rounded-3xl surface-card p-6 sm:p-8"
      >
        {/* Top Window Chrome */}
        <div className="flex items-center justify-between border-b border-[#1769F5]/10 pb-4">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#1769F5]/40" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#2454FF]/30" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#123DB8]/25" />
          </div>
          <span className="rounded-full bg-[#E8F0FF] px-3 py-1 text-[11px] font-semibold tracking-wide text-[#1769F5]">
            SYSTEM ARCHITECTURE
          </span>
        </div>

        {/* Core 3D Isometric-Inspired Grid */}
        <div className="mt-6 grid grid-cols-2 gap-3.5">
          <div className="rounded-2xl bg-gradient-to-br from-[#1769F5] to-[#123DB8] p-4 text-white shadow-lg shadow-[#1769F5]/25">
            <Globe className="h-5 w-5 text-white/90" />
            <p className="mt-3 text-xs font-medium text-white/80">Web Platforms</p>
            <p className="mt-0.5 text-sm font-semibold">Modern & Fast</p>
          </div>

          <div className="rounded-2xl bg-[#F3F7FF] border border-[#1769F5]/12 p-4">
            <Layers className="h-5 w-5 text-[#1769F5]" />
            <p className="mt-3 text-xs font-medium text-[#71809E]">UI/UX Craft</p>
            <p className="mt-0.5 text-sm font-semibold text-[#101B3C]">User-Centric</p>
          </div>

          <div className="rounded-2xl bg-[#F3F7FF] border border-[#1769F5]/12 p-4">
            <Code2 className="h-5 w-5 text-[#2454FF]" />
            <p className="mt-3 text-xs font-medium text-[#71809E]">Clean Code</p>
            <p className="mt-0.5 text-sm font-semibold text-[#101B3C]">Next.js & TS</p>
          </div>

          <div className="rounded-2xl bg-[#E8F0FF]/80 border border-[#1769F5]/15 p-4">
            <ShieldCheck className="h-5 w-5 text-[#123DB8]" />
            <p className="mt-3 text-xs font-medium text-[#71809E]">Engineering</p>
            <p className="mt-0.5 text-sm font-semibold text-[#101B3C]">Production Ready</p>
          </div>
        </div>

        {/* Bottom Status Bar */}
        <div className="mt-5 flex items-center justify-between rounded-xl bg-[#F3F7FF] px-4 py-2.5 border border-[#1769F5]/10">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#1769F5] animate-pulse" />
            <span className="text-xs font-medium text-[#101B3C]">
              AAYOM Digital Engine
            </span>
          </div>
          <span className="text-[11px] font-semibold text-[#1769F5]">v2026</span>
        </div>
      </motion.div>

      {/* Floating Geometric Accent Card 1 */}
      <motion.div
        animate={{ y: [-5, 5, -5] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-6 left-2 sm:left-4 z-20 rounded-2xl surface-card px-4 py-3 flex items-center gap-2.5"
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#E8F0FF] text-[#1769F5]">
          <Sparkles className="h-4 w-4" />
        </div>
        <div>
          <p className="text-[11px] font-medium text-[#71809E]">Design</p>
          <p className="text-xs font-semibold text-[#101B3C]">Precision UI</p>
        </div>
      </motion.div>

      {/* Floating Geometric Accent Card 2 */}
      <motion.div
        animate={{ y: [5, -5, 5] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-6 right-2 sm:right-4 z-20 rounded-2xl surface-card px-4 py-3 flex items-center gap-2.5"
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#1769F5] text-white">
          <Cpu className="h-4 w-4" />
        </div>
        <div>
          <p className="text-[11px] font-medium text-[#71809E]">Architecture</p>
          <p className="text-xs font-semibold text-[#101B3C]">Scalable Stack</p>
        </div>
      </motion.div>
    </div>
  );
}
