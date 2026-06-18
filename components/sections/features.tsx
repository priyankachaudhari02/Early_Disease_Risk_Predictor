"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Heart, Brain, BarChart3, Download, Lock, Clock } from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "AI-Powered Predictions",
    description: "Machine learning models trained on medical datasets for accurate disease risk assessment.",
    delay: 0,
  },
  {
    icon: Heart,
    title: "Personal Health Profile",
    description: "Track your vitals, symptoms, and lifestyle factors for comprehensive analysis.",
    delay: 0.1,
  },
  {
    icon: BarChart3,
    title: "Visual Analytics",
    description: "Beautiful charts and graphs to visualize your health metrics and risk levels.",
    delay: 0.2,
  },
  {
    icon: Download,
    title: "PDF Reports",
    description: "Download professional health reports for doctor consultation and record keeping.",
    delay: 0.3,
  },
  {
    icon: Lock,
    title: "Secure & Private",
    description: "Your health data is encrypted and protected with industry-leading security.",
    delay: 0.4,
  },
  {
    icon: Clock,
    title: "Instant Results",
    description: "Get your risk assessment in seconds, anytime, anywhere, on any device.",
    delay: 0.5,
  },
]

export function Features() {
  return (
    <section id="features" className="py-20 md:py-32 px-4">
      <div className="mx-auto max-w-6xl">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Powerful Features for Your Health</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to take control of your health journey
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: feature.delay }}
              >
                <Card className="h-full p-6 hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
