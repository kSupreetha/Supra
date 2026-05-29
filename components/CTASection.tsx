"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useHireModal } from "@/context/HireModalContext";

export default function CTASection() {
  const { open } = useHireModal();

  return (
    <section id="contact" className="py-24 px-6">
      <motion.div
        className="max-w-4xl mx-auto gradient-border glass-strong rounded-3xl p-12 md:p-20 text-center relative overflow-hidden"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[300px] bg-purple-600/15 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-500/10 rounded-full blur-[60px] pointer-events-none" />

        <div className="relative z-10">
          <p className="text-xs text-purple-400 uppercase tracking-widest font-semibold mb-4">
            Let&apos;s work together
          </p>
          <h2 className="text-4xl md:text-6xl font-black text-white leading-tight mb-6">
            Have a project
            <br />
            <span className="shimmer-text">in mind?</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto mb-10">
            I&apos;m currently available for freelance work. Drop me a message and let&apos;s
            see what we can build together.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => open()}
              className="bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white border-0 glow-purple text-base font-semibold px-10 h-13 group"
            >
              <Mail className="w-4 h-4 mr-2" />
              Get in touch
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => open()}
              className="glass border-white/10 text-white hover:bg-white/5 h-13 px-8 text-base"
            >
              View pricing
            </Button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
