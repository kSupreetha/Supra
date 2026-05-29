"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "How do we get started?",
    a: "Just reach out — send me a message with a brief description of what you need. We'll schedule a free 30-minute discovery call to talk through your goals, timeline, and budget. No pressure, no commitment.",
  },
  {
    q: "What's your typical turnaround time?",
    a: "It depends on the project scope. A simple landing page takes about 1–2 weeks. A full web app or mobile app typically takes 4–8 weeks. I'll give you a realistic timeline upfront before we start.",
  },
  {
    q: "Do you take on small or short projects?",
    a: "Yes — landing pages, single features, bug fixes, or quick UI improvements are all welcome. If I'm not the right fit for something very small, I'll tell you upfront.",
  },
  {
    q: "What does the payment process look like?",
    a: "For project work, I take 50% upfront and 50% on delivery. For retainers, it's billed monthly at the start of each cycle. I invoice via bank transfer or PayPal.",
  },
  {
    q: "Can you work with my existing team or codebase?",
    a: "Absolutely. I'm comfortable jumping into an existing codebase and collaborating with in-house teams, designers, or other freelancers. I adapt to your workflow.",
  },
  {
    q: "Do you offer post-launch support?",
    a: "Standard projects include 30 days of post-launch support for bug fixes. For ongoing work — new features, updates, maintenance — my Retainer plan is the best fit.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-xs text-purple-400 uppercase tracking-widest font-semibold">
            FAQ
          </span>
          <h2 className="mt-3 text-4xl md:text-5xl font-black text-white leading-tight">
            Common <span className="gradient-text">questions</span>
          </h2>
          <p className="mt-4 text-gray-400">
            Everything you might want to know before reaching out.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Accordion className="flex flex-col gap-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="glass rounded-xl border-none px-5"
              >
                <AccordionTrigger className="text-white text-sm font-semibold text-left hover:no-underline py-5 hover:text-purple-300 transition-colors">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-gray-400 text-sm leading-relaxed pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
