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
    q: "Do I need to be a developer to use Supra?",
    a: "Supra is built for developers and technical teams. However, with our no-code integrations and pre-built components, even non-technical users can configure and customize their experience through our visual dashboard.",
  },
  {
    q: "Can I use this template for commercial projects?",
    a: "Yes, absolutely. Your purchase includes a commercial license. You can use this template for unlimited client projects, SaaS products, and commercial applications.",
  },
  {
    q: "How does the 14-day trial work?",
    a: "Start your Pro trial with no credit card required. You get full access to all Pro features for 14 days. At the end of the trial, choose to subscribe or your account downgrades to Starter automatically.",
  },
  {
    q: "Is there a one-time purchase option?",
    a: "We offer a lifetime deal periodically during special promotions. Subscribe to our newsletter to be the first to know when we run our next lifetime offer.",
  },
  {
    q: "What frameworks does Supra support?",
    a: "This template is built with Next.js 15, Tailwind CSS v4, and shadcn/ui. It works perfectly with Vercel, Netlify, and any Node.js hosting. We're actively building versions for SvelteKit and Astro.",
  },
  {
    q: "How do I get support?",
    a: "Starter users have access to our community Discord with 3,000+ members. Pro and Enterprise customers get priority email support with guaranteed 24-hour response times. Enterprise includes a dedicated success manager.",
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
            Got <span className="gradient-text">questions?</span>
          </h2>
          <p className="mt-4 text-gray-400">
            Everything you need to know before getting started.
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
