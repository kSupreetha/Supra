"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    quote:
      "Supra cut our design-to-ship time in half. The glassmorphism components are stunning out of the box — our users think we hired a new design team.",
    name: "Sarah Chen",
    role: "Head of Product",
    company: "Flowbase",
    initials: "SC",
    color: "from-purple-500 to-violet-600",
    stars: 5,
  },
  {
    quote:
      "I've tried every template on Gumroad. This one is different. The attention to micro-interactions and the component architecture is just on another level.",
    name: "Marcus Webb",
    role: "Founder & CEO",
    company: "Dispatch",
    initials: "MW",
    color: "from-cyan-500 to-blue-600",
    stars: 5,
  },
  {
    quote:
      "The dark glassmorphism aesthetic is exactly what we needed for our B2B SaaS. Setup took 10 minutes and customization was a breeze.",
    name: "Priya Nair",
    role: "Lead Engineer",
    company: "Lumos Labs",
    initials: "PN",
    color: "from-pink-500 to-rose-600",
    stars: 5,
  },
  {
    quote:
      "Our conversion rate jumped 23% after switching to Supra's landing page template. The pricing section alone is worth the price.",
    name: "James Ortega",
    role: "Growth Lead",
    company: "Cascade",
    initials: "JO",
    color: "from-emerald-500 to-teal-600",
    stars: 5,
  },
  {
    quote:
      "Every section is perfectly crafted. I didn't change a single layout decision — just swapped in our brand colors and content.",
    name: "Yuki Tanaka",
    role: "UI Designer",
    company: "Polaris",
    initials: "YT",
    color: "from-orange-500 to-amber-600",
    stars: 5,
  },
  {
    quote:
      "The framer motion animations feel premium without being distracting. My clients are consistently blown away by the first impression.",
    name: "Alex Rivera",
    role: "Freelance Developer",
    company: "Independent",
    initials: "AR",
    color: "from-indigo-500 to-purple-600",
    stars: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-xs text-cyan-400 uppercase tracking-widest font-semibold">
            Testimonials
          </span>
          <h2 className="mt-3 text-4xl md:text-5xl font-black text-white leading-tight">
            Loved by builders{" "}
            <span className="gradient-text">worldwide</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              className="glass rounded-2xl p-6 flex flex-col gap-4 group hover:bg-white/[0.06] transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
            >
              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: t.stars }).map((_, j) => (
                  <span key={j} className="text-yellow-400 text-sm">★</span>
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-300 text-sm leading-relaxed flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-2 border-t border-white/5">
                <div
                  className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">{t.name}</p>
                  <p className="text-gray-500 text-xs">
                    {t.role} · {t.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
