"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CTASection() {
  return (
    <section className="py-24 px-6">
      <motion.div
        className="max-w-4xl mx-auto gradient-border glass-strong rounded-3xl p-12 md:p-20 text-center relative overflow-hidden"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[300px] bg-purple-600/15 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-500/10 rounded-full blur-[60px] pointer-events-none" />

        <div className="relative z-10">
          <p className="text-xs text-purple-400 uppercase tracking-widest font-semibold mb-4">
            Get started today
          </p>
          <h2 className="text-4xl md:text-6xl font-black text-white leading-tight mb-6">
            Ready to build
            <br />
            <span className="shimmer-text">something amazing?</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto mb-10">
            Join 12,000+ developers and teams who ship faster, look better, and
            convert more with Supra.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button
              size="lg"
              className="bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white border-0 glow-purple text-base font-semibold px-10 h-13 group"
            >
              Start free — no card needed
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="glass border-white/10 text-white hover:bg-white/5 h-13 px-8 text-base"
            >
              Schedule a demo
            </Button>
          </div>
          <p className="text-gray-600 text-sm mt-6">
            Free forever on Starter · No credit card required · Cancel anytime
          </p>
        </div>
      </motion.div>
    </section>
  );
}
