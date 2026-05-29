"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useHireModal } from "@/context/HireModalContext";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

export default function Hero() {
  const { open } = useHireModal();

  return (
    <section id="about" className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24 pb-16 overflow-hidden grid-bg">
      {/* Background orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] animate-float pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-500/15 rounded-full blur-[100px] animate-float-delay pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-800/10 rounded-full blur-[140px] pointer-events-none" />

      <motion.div
        className="relative z-10 max-w-4xl mx-auto flex flex-col items-center gap-6"
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.12 } } }}
      >
        <motion.div variants={fadeUp}>
          <Badge className="glass border-purple-500/30 text-purple-300 px-4 py-1.5 text-xs font-medium gap-1.5 rounded-full">
            Available for freelance work
          </Badge>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          className="text-5xl sm:text-6xl md:text-7xl font-black leading-[1.05] tracking-tight text-white"
        >
          Hi, I&apos;m Supreetha.
          <br />
          <span className="shimmer-text">I build things</span> people love.
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="max-w-2xl text-lg text-gray-400 leading-relaxed"
        >
          Freelance developer &amp; designer crafting beautiful websites, web apps,
          and mobile experiences — from first sketch to live product.
        </motion.p>

        <motion.div variants={fadeUp} className="flex flex-wrap gap-4 justify-center mt-2">
          <Button
            size="lg"
            onClick={() => open()}
            className="bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white border-0 glow-purple hover:shadow-purple-500/40 transition-all duration-300 text-base font-semibold px-8 h-12 group"
          >
            Hire me
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => open()}
            className="glass border-white/10 text-white hover:bg-white/5 hover:border-white/20 h-12 px-6 text-base gap-2"
          >
            <Mail className="w-4 h-4 text-purple-400" />
            Get in touch
          </Button>
        </motion.div>
      </motion.div>

      {/* Hero visual */}
      <motion.div
        className="relative z-10 mt-16 w-full max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="glass-strong gradient-border rounded-2xl overflow-hidden shadow-2xl shadow-purple-900/30">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/8">
            <div className="w-3 h-3 rounded-full bg-red-500/70" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
            <div className="w-3 h-3 rounded-full bg-green-500/70" />
            <div className="ml-4 flex-1 h-6 glass rounded-md" />
          </div>
          <div className="p-6 grid grid-cols-3 gap-4">
            {[
              { label: "Web Apps", value: "React / Next.js", tag: "Frontend" },
              { label: "Design", value: "Figma / Tailwind", tag: "UI/UX" },
              { label: "Mobile", value: "React Native", tag: "Cross-platform" },
            ].map((item) => (
              <div key={item.label} className="glass rounded-xl p-4">
                <p className="text-xs text-gray-500 mb-1">{item.label}</p>
                <p className="text-base font-bold text-white">{item.value}</p>
                <span className="text-xs text-purple-400">{item.tag}</span>
              </div>
            ))}
            <div className="col-span-2 glass rounded-xl p-4 h-32 flex flex-col gap-2 justify-center">
              <p className="text-xs text-gray-500 font-mono">// my approach</p>
              <p className="text-sm text-gray-300 font-mono leading-relaxed">
                clean code · great UX · on time
              </p>
              <div className="flex gap-2 mt-1">
                {["TypeScript", "Node.js", "Supabase"].map((t) => (
                  <span key={t} className="text-xs glass px-2 py-0.5 rounded-full text-purple-300">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="glass rounded-xl p-4 h-32 flex flex-col gap-2 justify-center items-center">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-cyan-400 mx-auto flex items-center justify-center text-white font-black text-lg">
                S
              </div>
              <p className="text-xs text-center text-gray-400">Supreetha</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
