"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "12K+", label: "Developers", sub: "building with Supra" },
  { value: "99.9%", label: "Uptime", sub: "guaranteed SLA" },
  { value: "4.9★", label: "Rating", sub: "across 2,400+ reviews" },
  { value: "50ms", label: "Avg response", sub: "globally distributed" },
];

export default function Stats() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            className="glass gradient-border rounded-2xl p-6 text-center hover:bg-white/[0.06] transition-colors duration-300"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <p className="text-4xl font-black gradient-text mb-1">{s.value}</p>
            <p className="text-white font-semibold text-sm">{s.label}</p>
            <p className="text-gray-500 text-xs mt-0.5">{s.sub}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
