"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function CTA() {
  return (
    <section className="py-20 md:py-32 px-4">
      <motion.div
        className="mx-auto max-w-4xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-white/20 dark:border-slate-700/30 rounded-xl shadow-lg p-8 md:p-12 text-center"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">Ready to Take Control of Your Health?</h2>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          Join thousands of users who are using EDRPAC to understand their health risks better. Start your free
          assessment today.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="text-base">
            <Link href="/auth/register">Get Started Free</Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="text-base bg-transparent">
            <Link href="/dashboard">View Dashboard</Link>
          </Button>
        </div>
      </motion.div>
    </section>
  )
}
