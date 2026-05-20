"use client";

import { motion } from "framer-motion";
import { UserPlus, Settings2, Rocket } from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    step: "01",
    title: "Create your account",
    description:
      "Sign up in seconds. No credit card required. Import your existing project or start from one of our production-ready templates.",
  },
  {
    icon: Settings2,
    step: "02",
    title: "Configure & customize",
    description:
      "Tailor every aspect to your brand. Set up your integrations, invite your team, and configure your workflows visually.",
  },
  {
    icon: Rocket,
    step: "03",
    title: "Launch with confidence",
    description:
      "One-click deploy to global edge. Monitor everything in real-time and iterate faster than ever before.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-6 relative overflow-hidden">
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-px h-full bg-gradient-to-b from-transparent via-purple-500/20 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-xs text-cyan-400 uppercase tracking-widest font-semibold">
            How it works
          </span>
          <h2 className="mt-3 text-4xl md:text-5xl font-black text-white leading-tight">
            Up and running in{" "}
            <span className="gradient-text">minutes, not months</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connector lines */}
          <div className="hidden md:block absolute top-12 left-1/3 right-1/3 h-px bg-gradient-to-r from-purple-500/40 via-cyan-500/40 to-purple-500/40" />

          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.step}
                className="relative flex flex-col items-center text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
              >
                {/* Step circle */}
                <div className="relative mb-6">
                  <div className="w-24 h-24 rounded-full glass gradient-border flex items-center justify-center group">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-600 to-cyan-500 flex items-center justify-center shadow-lg glow-purple">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                  </div>
                  <span className="absolute -top-2 -right-2 text-xs font-black text-purple-400 glass rounded-full px-2 py-0.5">
                    {s.step}
                  </span>
                </div>

                <h3 className="text-white font-bold text-xl mb-3">{s.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                  {s.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
