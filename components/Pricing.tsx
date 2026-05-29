"use client";

import { motion } from "framer-motion";
import { Check, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useHireModal } from "@/context/HireModalContext";
import { siteConfig } from "@/lib/config";

const plans = [
  {
    key: "starter" as const,
    name: "Starter",
    price: "From $500",
    period: "per project",
    description: "Perfect for landing pages, portfolio sites, or small web projects.",
    features: [
      "1–4 page website",
      "Mobile responsive design",
      "Basic SEO setup",
      "1 round of revisions",
      "2 weeks delivery",
    ],
    cta: "Get a quote",
    featured: false,
  },
  {
    key: "standard" as const,
    name: "Standard",
    price: "From $2,000",
    period: "per project",
    description: "For full web apps, design systems, or cross-platform mobile apps.",
    features: [
      "Full web app or mobile app",
      "UI/UX design included",
      "Authentication & database",
      "3 rounds of revisions",
      "4–8 weeks delivery",
      "30-day post-launch support",
    ],
    cta: "Let's talk",
    featured: true,
    badge: "Most popular",
  },
  {
    key: "retainer" as const,
    name: "Retainer",
    price: "From $800",
    period: "per month",
    description: "Ongoing partnership for updates, new features, and continuous improvement.",
    features: [
      "Up to 40 hours/month",
      "New features & updates",
      "Bug fixes & maintenance",
      "Priority response",
      "Monthly progress reports",
      "Cancel anytime",
    ],
    cta: "Start a conversation",
    featured: false,
  },
];

export default function Pricing() {
  const { open } = useHireModal();

  return (
    <section id="pricing" className="py-24 px-6 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-purple-900/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-xs text-purple-400 uppercase tracking-widest font-semibold">
            Pricing
          </span>
          <h2 className="mt-3 text-4xl md:text-5xl font-black text-white leading-tight">
            Transparent{" "}
            <span className="gradient-text">pricing</span>
          </h2>
          <p className="mt-4 text-gray-400 text-lg">
            Flexible packages to fit your project. Every quote is custom — these are starting points.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan, i) => {
            const paymentLink = siteConfig.paymentLinks[plan.key];
            return (
              <motion.div
                key={plan.name}
                className={`relative rounded-2xl p-7 flex flex-col transition-all duration-300 ${
                  plan.featured
                    ? "gradient-border glow-purple glass-strong"
                    : "glass"
                }`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -4 }}
              >
                {plan.badge && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-600 to-cyan-500 text-white border-0 px-4 py-1 text-xs">
                    {plan.badge}
                  </Badge>
                )}

                <div className="mb-6">
                  <h3 className="text-white font-bold text-xl">{plan.name}</h3>
                  <p className="text-gray-400 text-sm mt-1">{plan.description}</p>
                </div>

                <div className="mb-6">
                  <span className="text-4xl font-black text-white">{plan.price}</span>
                  <span className="text-gray-500 text-sm ml-2">{plan.period}</span>
                </div>

                <ul className="flex flex-col gap-3 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm">
                      <div className="w-5 h-5 rounded-full bg-gradient-to-br from-purple-500 to-cyan-400 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-white" strokeWidth={3} />
                      </div>
                      <span className="text-gray-300">{f}</span>
                    </li>
                  ))}
                </ul>

                {/* Primary CTA */}
                <Button
                  onClick={() => open(plan.name)}
                  className={
                    plan.featured
                      ? "bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white border-0 w-full h-11 font-semibold"
                      : "glass border-white/10 hover:bg-white/5 text-white w-full h-11 font-semibold"
                  }
                >
                  {plan.cta}
                </Button>

                {/* Pay deposit button */}
                {paymentLink && (
                  <a href={paymentLink} target="_blank" rel="noopener noreferrer" className="mt-2">
                    <Button
                      variant="outline"
                      className="glass border-purple-500/30 hover:bg-purple-500/10 text-purple-300 hover:text-white w-full h-10 text-sm gap-2"
                    >
                      <CreditCard className="w-4 h-4" />
                      Pay deposit
                    </Button>
                  </a>
                )}
              </motion.div>
            );
          })}
        </div>

        <p className="text-center text-gray-600 text-sm mt-8">
          Not sure which fits?{" "}
          <button onClick={() => open()} className="text-purple-400 hover:text-purple-300 transition-colors">
            Send me a message
          </button>{" "}
          and we&apos;ll figure it out together.
        </p>
      </div>
    </section>
  );
}
