"use client"

import { motion } from "framer-motion"
import { Header } from "@/components/layout/header"
import { Hero } from "@/components/sections/hero"
import { Features } from "@/components/sections/features"
import { HowItWorks } from "@/components/sections/how-it-works"
import { CTA } from "@/components/sections/cta"
import { Footer } from "@/components/layout/footer"

export function Landing() {
  return (
    <div className="min-h-screen bg-background overflow-hidden">
      <Header />
      <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
        <Hero />
        <Features />
        <HowItWorks />
        <CTA />
      </motion.main>
      <Footer />
    </div>
  )
}
