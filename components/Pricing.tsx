"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const plans = [
  {
    name: "Starter",
    monthlyPrice: 0,
    yearlyPrice: 0,
    description: "Perfect for side projects and early-stage ideas.",
    features: [
      "Up to 3 projects",
      "5,000 monthly events",
      "Community support",
      "Basic analytics",
      "1 team member",
    ],
    cta: "Start for free",
    featured: false,
  },
  {
    name: "Pro",
    monthlyPrice: 49,
    yearlyPrice: 39,
    description: "For growing teams who need more power and flexibility.",
    features: [
      "Unlimited projects",
      "500,000 monthly events",
      "Priority support",
      "Advanced analytics",
      "Up to 10 team members",
      "Custom domains",
      "Remove branding",
    ],
    cta: "Start 14-day trial",
    featured: true,
    badge: "Most popular",
  },
  {
    name: "Enterprise",
    monthlyPrice: 199,
    yearlyPrice: 159,
    description: "For large teams that demand security, scale, and control.",
    features: [
      "Everything in Pro",
      "Unlimited events",
      "Dedicated support",
      "SLA guarantee",
      "Unlimited members",
      "SSO / SAML",
      "Audit logs",
      "On-premise option",
    ],
    cta: "Talk to sales",
    featured: false,
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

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
            Simple, transparent{" "}
            <span className="gradient-text">pricing</span>
          </h2>
          <p className="mt-4 text-gray-400 text-lg">
            No hidden fees. Cancel anytime.
          </p>

          {/* Toggle */}
          <div className="mt-8 inline-flex items-center glass rounded-full p-1 gap-1">
            <button
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                !yearly
                  ? "bg-gradient-to-r from-purple-600 to-cyan-500 text-white shadow"
                  : "text-gray-400 hover:text-white"
              }`}
              onClick={() => setYearly(false)}
            >
              Monthly
            </button>
            <button
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                yearly
                  ? "bg-gradient-to-r from-purple-600 to-cyan-500 text-white shadow"
                  : "text-gray-400 hover:text-white"
              }`}
              onClick={() => setYearly(true)}
            >
              Yearly
              <span className="text-xs bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded-full">
                -20%
              </span>
            </button>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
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
                <span className="text-5xl font-black text-white">
                  ${yearly ? plan.yearlyPrice : plan.monthlyPrice}
                </span>
                <span className="text-gray-500 text-sm ml-2">/month</span>
                {yearly && plan.yearlyPrice > 0 && (
                  <p className="text-xs text-emerald-400 mt-1">
                    Billed yearly · Save ${(plan.monthlyPrice - plan.yearlyPrice) * 12}/yr
                  </p>
                )}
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

              <Button
                className={
                  plan.featured
                    ? "bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white border-0 w-full h-11 font-semibold"
                    : "glass border-white/10 hover:bg-white/5 text-white w-full h-11 font-semibold"
                }
              >
                {plan.cta}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
