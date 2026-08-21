"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Play } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 lg:pt-48 lg:pb-32">
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto space-y-8"
        >
          <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight">
            <span className="text-transparent bg-clip-text bg-linear-to-r from-accent-peach via-accent-sky to-accent-aqua">
              Artha
            </span>
          </h1>
          <p className="text-xl md:text-3xl text-muted-foreground font-medium">
            Master your wealth. Track every penny. Manage your ledgers.
          </p>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            The ultimate personal finance app combining seamless expense tracking with a dedicated &quot;app within the app&quot; for your personal lend and borrow ledgers.
          </p>

          <div className="pt-8 flex justify-center">
            <Link
              href="#"
              className="inline-flex items-center gap-3 bg-foreground text-background px-6 py-3 rounded-xl hover:scale-105 transition-transform duration-300 shadow-lg"
            >
              <Play className="w-8 h-8 fill-current" />
              <div className="flex flex-col items-start leading-none">
                <span className="text-[10px] uppercase tracking-wider opacity-80">Get it on</span>
                <span className="text-lg font-bold">Google Play</span>
              </div>
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Background Decorative Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-200 h-200 bg-accent-sky/20 rounded-full blur-[120px] -z-10 pointer-events-none opacity-50 dark:opacity-20" />
    </section>
  );
}
