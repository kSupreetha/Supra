"use client";

import { motion } from "framer-motion";
import { Globe, Palette, Smartphone, Code2, Zap, HeartHandshake } from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Web Development",
    description:
      "Full-stack web apps and websites built with React, Next.js, and Node.js. Fast, accessible, and built to scale.",
    color: "from-purple-500 to-violet-500",
    glow: "rgba(168,85,247,0.2)",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description:
      "Clean, intuitive interfaces designed in Figma with a focus on real user experience — not just looks.",
    color: "from-cyan-500 to-blue-500",
    glow: "rgba(6,182,212,0.2)",
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description:
      "Cross-platform mobile apps with React Native — one codebase, iOS and Android, shipped fast.",
    color: "from-pink-500 to-rose-500",
    glow: "rgba(236,72,153,0.2)",
  },
  {
    icon: Code2,
    title: "Clean Code",
    description:
      "TypeScript-first, well-structured, and maintainable. Code you or your team can confidently build on.",
    color: "from-emerald-500 to-teal-500",
    glow: "rgba(16,185,129,0.2)",
  },
  {
    icon: Zap,
    title: "Performance",
    description:
      "Speed matters. Every project is optimized for Core Web Vitals, fast load times, and smooth interactions.",
    color: "from-yellow-500 to-orange-500",
    glow: "rgba(234,179,8,0.2)",
  },
  {
    icon: HeartHandshake,
    title: "Ongoing Support",
    description:
      "Launch is just the beginning. I offer retainer plans for updates, new features, and long-term partnership.",
    color: "from-indigo-500 to-purple-500",
    glow: "rgba(99,102,241,0.2)",
  },
];

export default function Features() {
  return (
    <section id="services" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-xs text-purple-400 uppercase tracking-widest font-semibold">
            Services
          </span>
          <h2 className="mt-3 text-4xl md:text-5xl font-black text-white leading-tight">
            What I can
            <br />
            <span className="gradient-text">build for you</span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto text-lg">
            From idea to shipped product — I handle design, development, and everything in between.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                className="glass rounded-2xl p-6 group hover:bg-white/[0.06] transition-all duration-300 cursor-default relative overflow-hidden"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                whileHover={{ y: -4 }}
              >
                <div
                  className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: s.glow }}
                />

                <div
                  className={`w-11 h-11 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center mb-4 shadow-lg`}
                >
                  <Icon className="w-5 h-5 text-white" strokeWidth={2} />
                </div>

                <h3 className="text-white font-bold text-lg mb-2">{s.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{s.description}</p>

                <div
                  className={`absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r ${s.color} opacity-0 group-hover:opacity-30 transition-opacity duration-300`}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
