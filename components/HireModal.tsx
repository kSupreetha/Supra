"use client";

import { useState, useEffect, FormEvent, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, CreditCard, CheckCircle2, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useHireModal } from "@/context/HireModalContext";
import { siteConfig } from "@/lib/config";

const services = [
  "Web Development",
  "UI/UX Design",
  "Mobile App",
  "Web + Design (Full project)",
  "Monthly Retainer",
  "Other / Not sure yet",
];

const planPaymentLinks: Record<string, string> = {
  Starter: siteConfig.paymentLinks.starter,
  Standard: siteConfig.paymentLinks.standard,
  Retainer: siteConfig.paymentLinks.retainer,
};

type Tab = "contact" | "payment";

export default function HireModal() {
  const { isOpen, selectedPlan, close } = useHireModal();
  const [tab, setTab] = useState<Tab>("contact");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    service: selectedPlan ? `${selectedPlan} plan` : "",
    budget: "",
    message: "",
  });

  useEffect(() => {
    setForm({ name: "", email: "", service: selectedPlan ? `${selectedPlan} plan` : "", budget: "", message: "" });
    setSubmitted(false);
    setError("");
    setTab("contact");
  }, [selectedPlan, isOpen]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch(siteConfig.formspreeEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          service: form.service,
          budget: form.budget || "Not specified",
          message: form.message,
          _subject: `Project Inquiry${selectedPlan ? ` — ${selectedPlan} Plan` : ""}`,
        }),
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        setError("Something went wrong. Please try again or email me directly.");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const paymentLink = selectedPlan ? planPaymentLinks[selectedPlan] : null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />

          {/* Modal */}
          <motion.div
            className="fixed inset-0 z-[101] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="glass-strong gradient-border rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-white/8">
                <div>
                  <h2 className="text-white font-black text-xl">
                    {selectedPlan ? `${selectedPlan} Plan` : "Hire Me"}
                  </h2>
                  <p className="text-gray-500 text-sm mt-0.5">
                    {selectedPlan
                      ? "Send your details or pay the deposit to get started."
                      : "Tell me about your project — I'll get back to you within 24h."}
                  </p>
                </div>
                <button
                  onClick={close}
                  className="w-8 h-8 glass rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Tabs — only show if a plan is selected and has a payment link */}
              {selectedPlan && paymentLink && (
                <div className="flex gap-1 px-6 pt-4">
                  {(["contact", "payment"] as Tab[]).map((t) => (
                    <button
                      key={t}
                      onClick={() => setTab(t)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all capitalize ${
                        tab === t
                          ? "bg-gradient-to-r from-purple-600 to-cyan-500 text-white"
                          : "glass text-gray-400 hover:text-white"
                      }`}
                    >
                      {t === "contact" ? "Contact Me" : "Pay Deposit"}
                    </button>
                  ))}
                </div>
              )}

              <div className="px-6 py-5">
                {/* Contact Form */}
                {tab === "contact" && !submitted && (
                  <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs text-gray-400 font-medium">Your name *</label>
                        <input
                          required
                          type="text"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Ravi Kumar"
                          className="glass rounded-lg px-3 py-2.5 text-sm text-white placeholder:text-gray-600 border border-white/8 focus:border-purple-500/50 focus:outline-none transition-colors"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs text-gray-400 font-medium">Email *</label>
                        <input
                          required
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="you@company.com"
                          className="glass rounded-lg px-3 py-2.5 text-sm text-white placeholder:text-gray-600 border border-white/8 focus:border-purple-500/50 focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs text-gray-400 font-medium">Service needed</label>
                      <select
                        value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}
                        className="glass rounded-lg px-3 py-2.5 text-sm text-white border border-white/8 focus:border-purple-500/50 focus:outline-none transition-colors bg-transparent"
                      >
                        <option value="" className="bg-gray-900">Select a service…</option>
                        {services.map((s) => (
                          <option key={s} value={s} className="bg-gray-900">{s}</option>
                        ))}
                      </select>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs text-gray-400 font-medium">Budget (optional)</label>
                      <input
                        type="text"
                        value={form.budget}
                        onChange={(e) => setForm({ ...form, budget: e.target.value })}
                        placeholder="e.g. $1,000 – $3,000"
                        className="glass rounded-lg px-3 py-2.5 text-sm text-white placeholder:text-gray-600 border border-white/8 focus:border-purple-500/50 focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs text-gray-400 font-medium">Tell me about your project *</label>
                      <textarea
                        required
                        rows={4}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="What are you building? What's your timeline?"
                        className="glass rounded-lg px-3 py-2.5 text-sm text-white placeholder:text-gray-600 border border-white/8 focus:border-purple-500/50 focus:outline-none transition-colors resize-none"
                      />
                    </div>

                    {error && (
                      <p className="text-red-400 text-xs text-center">{error}</p>
                    )}

                    <Button
                      type="submit"
                      disabled={submitting}
                      className="bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white border-0 h-11 font-semibold gap-2 mt-1 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      <Send className="w-4 h-4" />
                      {submitting ? "Sending…" : "Send message"}
                    </Button>

                    <p className="text-xs text-gray-600 text-center">
                      I reply within 24 hours.
                    </p>
                  </form>
                )}

                {/* Submitted state */}
                {tab === "contact" && submitted && (
                  <div className="flex flex-col items-center gap-4 py-8 text-center">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-cyan-400 flex items-center justify-center">
                      <CheckCircle2 className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-white font-bold text-lg">Message sent!</h3>
                    <p className="text-gray-400 text-sm max-w-xs">
                      Your message has been delivered to {siteConfig.name}. Expect a reply within 24 hours.
                    </p>
                    <Button
                      onClick={close}
                      className="glass border-white/10 hover:bg-white/5 text-white mt-2"
                    >
                      Close
                    </Button>
                  </div>
                )}

                {/* Payment Tab */}
                {tab === "payment" && selectedPlan && (
                  <div className="flex flex-col gap-5">
                    <div className="glass rounded-xl p-4">
                      <p className="text-xs text-gray-500 mb-1">Selected plan</p>
                      <p className="text-white font-bold">{selectedPlan}</p>
                      <p className="text-gray-400 text-sm mt-1">
                        Pay the deposit to lock in your spot and get started.
                      </p>
                    </div>

                    {paymentLink ? (
                      <a href={paymentLink} target="_blank" rel="noopener noreferrer">
                        <Button className="bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white border-0 w-full h-11 font-semibold gap-2">
                          <CreditCard className="w-4 h-4" />
                          Pay deposit
                          <ExternalLink className="w-3 h-3 ml-1 opacity-60" />
                        </Button>
                      </a>
                    ) : (
                      <div className="glass rounded-xl p-4 border border-yellow-500/20 text-center">
                        <p className="text-yellow-400 text-sm font-medium mb-1">Payment link not configured</p>
                        <p className="text-gray-500 text-xs">
                          Add your payment link to <code className="text-purple-400">lib/config.ts</code>
                        </p>
                      </div>
                    )}

                    <p className="text-xs text-gray-600 text-center">
                      Or use the Contact tab to reach out first — no payment required.
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
