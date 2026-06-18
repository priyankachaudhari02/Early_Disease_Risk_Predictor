"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { User, FileText, Zap, CheckCircle } from "lucide-react"

const steps = [
  {
    icon: User,
    title: "Create Account",
    description: "Sign up securely with your email and personal information.",
    number: "01",
  },
  {
    icon: FileText,
    title: "Input Health Data",
    description: "Provide your symptoms, vitals, and lifestyle information.",
    number: "02",
  },
  {
    icon: Zap,
    title: "Get Predictions",
    description: "Our AI analyzes your data and generates risk predictions.",
    number: "03",
  },
  {
    icon: CheckCircle,
    title: "Get Recommendations",
    description: "Receive personalized health tips and suggested tests.",
    number: "04",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 md:py-32 px-4 bg-secondary/30">
      <div className="mx-auto max-w-6xl">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">How It Works</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Simple, secure, and scientific approach to disease prediction
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <Card className="relative p-6 h-full overflow-hidden group hover:shadow-lg transition-shadow">
                  <div className="absolute top-0 left-0 text-6xl font-bold text-primary/10 group-hover:text-primary/20 transition-colors">
                    {step.number}
                  </div>
                  <div className="relative z-10">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                    <p className="text-muted-foreground text-sm">{step.description}</p>
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
