"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24 pb-16 overflow-hidden grid-bg">
      {/* Background orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] animate-float pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-500/15 rounded-full blur-[100px] animate-float-delay pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-800/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-4xl mx-auto flex flex-col items-center gap-6"
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.12 } } }}
      >
        {/* Badge */}
        <motion.div variants={fadeUp}>
          <Badge className="glass border-purple-500/30 text-purple-300 px-4 py-1.5 text-xs font-medium gap-1.5 rounded-full">
            <Sparkles className="w-3 h-3" />
            New · v2.0 is here — faster & more beautiful
          </Badge>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={fadeUp}
          className="text-5xl sm:text-6xl md:text-7xl font-black leading-[1.05] tracking-tight text-white"
        >
          Build products your
          <br />
          users will{" "}
          <span className="shimmer-text">absolutely love</span>
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          variants={fadeUp}
          className="max-w-2xl text-lg text-gray-400 leading-relaxed"
        >
          Supra is the design system and component library that helps
          ambitious teams ship beautiful, accessible, and performant interfaces
          in record time.
        </motion.p>

        {/* CTA row */}
        <motion.div variants={fadeUp} className="flex flex-wrap gap-4 justify-center mt-2">
          <Button
            size="lg"
            className="bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white border-0 glow-purple hover:shadow-purple-500/40 transition-all duration-300 text-base font-semibold px-8 h-12 group"
          >
            Start building free
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="glass border-white/10 text-white hover:bg-white/5 hover:border-white/20 h-12 px-6 text-base gap-2 group"
          >
            <Play className="w-4 h-4 text-purple-400 group-hover:scale-110 transition-transform" />
            Watch demo
          </Button>
        </motion.div>

        {/* Social proof */}
        <motion.div
          variants={fadeUp}
          className="flex flex-col sm:flex-row items-center gap-4 text-sm text-gray-500 mt-2"
        >
          <div className="flex -space-x-2">
            {["A", "B", "C", "D", "E"].map((l, i) => (
              <div
                key={l}
                className="w-8 h-8 rounded-full border-2 border-[#030712] flex items-center justify-center text-xs font-bold text-white"
                style={{
                  background: `hsl(${260 + i * 20}, 70%, 55%)`,
                }}
              >
                {l}
              </div>
            ))}
          </div>
          <span>
            Trusted by{" "}
            <span className="text-white font-semibold">12,000+</span> developers
            worldwide
          </span>
        </motion.div>
      </motion.div>

      {/* Hero visual — glass dashboard mockup */}
      <motion.div
        className="relative z-10 mt-16 w-full max-w-5xl mx-auto"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="glass-strong gradient-border rounded-2xl overflow-hidden shadow-2xl shadow-purple-900/30">
          {/* Fake browser chrome */}
          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/8">
            <div className="w-3 h-3 rounded-full bg-red-500/70" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
            <div className="w-3 h-3 rounded-full bg-green-500/70" />
            <div className="ml-4 flex-1 h-6 glass rounded-md" />
          </div>
          {/* Mock dashboard content */}
          <div className="p-6 grid grid-cols-3 gap-4">
            {[
              { label: "Total Revenue", value: "$48,295", change: "+12.5%" },
              { label: "Active Users", value: "24,103", change: "+8.2%" },
              { label: "Conversion", value: "3.64%", change: "+1.1%" },
            ].map((stat) => (
              <div key={stat.label} className="glass rounded-xl p-4">
                <p className="text-xs text-gray-500 mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <span className="text-xs text-emerald-400">{stat.change}</span>
              </div>
            ))}
            <div className="col-span-2 glass rounded-xl p-4 h-32 flex items-end gap-1">
              {[40, 65, 45, 80, 55, 90, 70, 95, 60, 85, 75, 100].map(
                (h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-sm"
                    style={{
                      height: `${h}%`,
                      background: `linear-gradient(to top, rgba(168,85,247,0.8), rgba(6,182,212,0.6))`,
                    }}
                  />
                )
              )}
            </div>
            <div className="glass rounded-xl p-4 h-32 flex flex-col gap-2 justify-center">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-cyan-400 mx-auto flex items-center justify-center text-white font-bold">
                73%
              </div>
              <p className="text-xs text-center text-gray-400">Goal reached</p>
            </div>
          </div>
        </div>

        {/* Floating cards */}
        <div className="absolute -left-6 top-1/3 glass gradient-border rounded-xl p-3 shadow-xl hidden lg:flex items-center gap-3 animate-float">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center">
            <span className="text-emerald-400 text-sm font-bold">↑</span>
          </div>
          <div>
            <p className="text-xs text-white font-semibold">+128 signups</p>
            <p className="text-xs text-gray-500">in the last hour</p>
          </div>
        </div>
        <div className="absolute -right-6 bottom-1/3 glass gradient-border rounded-xl p-3 shadow-xl hidden lg:flex items-center gap-3 animate-float-delay">
          <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400 text-sm">
            ★
          </div>
          <div>
            <p className="text-xs text-white font-semibold">4.9 / 5.0</p>
            <p className="text-xs text-gray-500">avg. rating</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
