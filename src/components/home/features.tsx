"use client";

import { motion } from "framer-motion";
import { 
  WalletCards, 
  Sparkles, 
  LineChart, 
  CalendarDays, 
  BellRing, 
  ShieldCheck
} from "lucide-react";

const features = [
  {
    title: "Expense Tracking",
    description: "Categorize your spending with custom icons and intuitive flows.",
    icon: WalletCards,
  },
  {
    title: "AI-Powered Insights",
    description: "Gemini-backed tips and a Financial Health Score to keep you on track.",
    icon: Sparkles,
  },
  {
    title: "Dynamic Analytics",
    description: "Deep dive into 1M, 3M, 6M, and 1Y trend charts and category breakdowns.",
    icon: LineChart,
  },
  {
    title: "Year-in-Review",
    description: "Swipeable, beautifully crafted recaps of your financial year.",
    icon: CalendarDays,
  },
  {
    title: "Budgets & Subscriptions",
    description: "Set strict budgets and get smart reminders for upcoming renewals.",
    icon: BellRing,
  },
  {
    title: "Enterprise-Grade Security",
    description: "Biometric lock, optional 2FA, and Row-Level Security data isolation.",
    icon: ShieldCheck,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function FeaturesSection() {
  return (
    <section className="py-24 bg-muted/50">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primary mb-4">Everything you need.</h2>
          <p className="text-lg text-muted-foreground">Powerful features designed to give you total control over your money.</p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-card p-8 rounded-2xl shadow-sm border border-border/50 hover:border-accent-sky/50 transition-colors group"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
