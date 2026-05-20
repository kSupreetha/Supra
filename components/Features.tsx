"use client";

import { motion } from "framer-motion";
import {
  Zap, Shield, BarChart3, Layers, Globe2, Puzzle,
} from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description:
      "Optimized for performance from the ground up. Sub-50ms response times with our globally distributed edge network.",
    color: "from-yellow-500 to-orange-500",
    glow: "rgba(234,179,8,0.2)",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description:
      "SOC 2 Type II certified. End-to-end encryption, role-based access control, and advanced threat detection.",
    color: "from-emerald-500 to-teal-500",
    glow: "rgba(16,185,129,0.2)",
  },
  {
    icon: BarChart3,
    title: "Deep Analytics",
    description:
      "Real-time dashboards, custom funnels, and AI-powered insights to understand your users like never before.",
    color: "from-purple-500 to-violet-500",
    glow: "rgba(168,85,247,0.2)",
  },
  {
    icon: Layers,
    title: "Modular by Design",
    description:
      "Mix and match components to craft the perfect experience. Every piece is composable and extensible.",
    color: "from-blue-500 to-indigo-500",
    glow: "rgba(59,130,246,0.2)",
  },
  {
    icon: Globe2,
    title: "Global Reach",
    description:
      "Deploy to 35+ regions in one click. Automatic failover, geo-routing, and multi-region replication.",
    color: "from-cyan-500 to-sky-500",
    glow: "rgba(6,182,212,0.2)",
  },
  {
    icon: Puzzle,
    title: "600+ Integrations",
    description:
      "Connect with the tools you already love. Zapier, Stripe, HubSpot, Slack, and hundreds more — ready to go.",
    color: "from-pink-500 to-rose-500",
    glow: "rgba(236,72,153,0.2)",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-xs text-purple-400 uppercase tracking-widest font-semibold">
            Features
          </span>
          <h2 className="mt-3 text-4xl md:text-5xl font-black text-white leading-tight">
            Everything you need to
            <br />
            <span className="gradient-text">scale without limits</span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto text-lg">
            A complete platform built for teams who move fast and demand the
            best from their infrastructure.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                className="glass rounded-2xl p-6 group hover:bg-white/[0.06] transition-all duration-300 cursor-default relative overflow-hidden"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                whileHover={{ y: -4 }}
              >
                {/* Hover glow */}
                <div
                  className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: f.glow }}
                />

                {/* Icon */}
                <div
                  className={`w-11 h-11 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-4 shadow-lg`}
                >
                  <Icon className="w-5 h-5 text-white" strokeWidth={2} />
                </div>

                <h3 className="text-white font-bold text-lg mb-2">{f.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {f.description}
                </p>

                {/* Bottom gradient line */}
                <div
                  className={`absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r ${f.color} opacity-0 group-hover:opacity-30 transition-opacity duration-300`}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
