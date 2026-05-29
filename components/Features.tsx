"use client";

import { motion } from "framer-motion";
import { Globe, Palette, Smartphone, Code2, Zap, HeartHandshake, type LucideIcon } from "lucide-react";
import { siteConfig } from "@/lib/config";

const icons: LucideIcon[] = [Globe, Palette, Smartphone, Code2, Zap, HeartHandshake];

const services = siteConfig.services.map((s, i) => ({ ...s, icon: icons[i] }));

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
