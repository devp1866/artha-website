"use client";

import { motion } from "framer-motion";
import { Lock, Heart } from "lucide-react";

export function WhyArthaSection() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold mb-12 text-primary">Why Artha?</h2>
          
          <div className="grid md:grid-cols-2 gap-12 text-left">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-full bg-accent-peach/20 flex items-center justify-center text-accent-peach mb-6">
                <Lock className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-semibold">Absolute Privacy.</h3>
              <p className="text-muted-foreground leading-relaxed">
                Your financial data is yours alone. We have zero ads, we don&apos;t sell your data, and we offer a seamless 1-click in-app account deletion. Your trust is our priority.
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-full bg-accent-aqua/20 flex items-center justify-center text-accent-aqua mb-6">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-semibold">Built with intent.</h3>
              <p className="text-muted-foreground leading-relaxed">
                Artha was built as an independent solo project to solve real problems, not to satisfy investors. Every feature is crafted with care and purpose for people who value their time and money.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
