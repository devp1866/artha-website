"use client";

import { motion } from "framer-motion";
import { Handshake } from "lucide-react";

export function PersonalLedgerSection() {
  return (
    <section className="py-32 relative overflow-hidden bg-[#0A1118] text-white">
      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-sky/20 text-accent-sky text-sm font-semibold mb-6">
              <Handshake className="w-4 h-4" />
              App within the App
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              The Personal Ledger
            </h2>
            <p className="text-lg text-slate-300 mb-8 leading-relaxed">
              Tired of forgetting who owes you money or who you need to pay back? 
              Artha features a dedicated, khata-book style ledger specifically for tracking 
              money lent and borrowed with friends, family, and colleagues.
            </p>
            <ul className="space-y-4 text-slate-300">
              <li className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-accent-peach" />
                Clear balances for every person.
              </li>
              <li className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-accent-sky" />
                Settle up easily with partial payments.
              </li>
              <li className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-accent-aqua" />
                Completely isolated from your main expense tracking.
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/* Abstract visual representation of the ledger UI */}
            <div className="aspect-4/3 bg-slate-900/50 rounded-2xl border border-slate-700 p-6 shadow-2xl backdrop-blur-sm relative overflow-hidden">
              <div className="space-y-4 relative z-10">
                <div className="h-8 w-1/3 bg-slate-800 rounded-lg animate-pulse" />
                <div className="flex justify-between items-center p-4 bg-slate-800/50 rounded-xl border border-slate-700/50">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-accent-peach/20 flex items-center justify-center text-accent-peach font-bold">A</div>
                    <div>
                      <div className="h-4 w-24 bg-slate-700 rounded mb-2" />
                      <div className="h-3 w-16 bg-slate-700/50 rounded" />
                    </div>
                  </div>
                  <div className="text-accent-aqua font-semibold">+$45.00</div>
                </div>
                <div className="flex justify-between items-center p-4 bg-slate-800/50 rounded-xl border border-slate-700/50">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-accent-sky/20 flex items-center justify-center text-accent-sky font-bold">R</div>
                    <div>
                      <div className="h-4 w-24 bg-slate-700 rounded mb-2" />
                      <div className="h-3 w-16 bg-slate-700/50 rounded" />
                    </div>
                  </div>
                  <div className="text-accent-peach font-semibold">-$120.00</div>
                </div>
              </div>
              <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-accent-sky/10 rounded-full blur-[60px]" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
