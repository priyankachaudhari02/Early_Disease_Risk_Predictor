"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Zap } from "lucide-react"

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  }

  return (
    <section className="relative px-4 py-20 sm:py-32 md:py-40 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-40 right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 left-40 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
      </div>

      <div className="mx-auto max-w-4xl">
        <motion.div className="text-center" variants={containerVariants} initial="hidden" animate="visible">
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 mb-6"
            variants={itemVariants}
          >
            <Zap className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium">AI-Powered Health Predictions</span>
          </motion.div>

          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight"
            variants={itemVariants}
          >
            Predict Your Health Risk{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              Before It's Too Late
            </span>
          </motion.h1>

          <motion.p
            className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed"
            variants={itemVariants}
          >
            Early Disease Risk Predictor and Consultant uses advanced machine learning to analyze your health data and
            provide personalized risk assessments for diabetes, heart disease, and more.
          </motion.p>

          <motion.div className="flex flex-col sm:flex-row gap-4 justify-center items-center" variants={itemVariants}>
            <Button asChild size="lg" className="text-base">
              <Link href="/auth/register">Start Prediction</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-base bg-transparent">
              <Link href="/dashboard">View Demo</Link>
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div className="grid grid-cols-3 gap-4 mt-16" variants={itemVariants}>
            {[
              { label: "Diseases", value: "10+" },
              { label: "Accuracy", value: "94%" },
              { label: "Users", value: "1000+" },
            ].map((stat, i) => (
              <div
                key={i}
                className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-white/20 dark:border-slate-700/30 rounded-xl shadow-lg p-4"
              >
                <div className="text-2xl font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
