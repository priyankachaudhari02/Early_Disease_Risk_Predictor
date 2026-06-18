"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { AlertCircle, CheckCircle, AlertTriangle, Download, Share2, ArrowLeft } from "lucide-react"
import Link from "next/link"

export function Results() {
  const riskData = [
    { disease: "Diabetes", risk: 68, severity: "high" },
    { disease: "Heart Disease", risk: 42, severity: "medium" },
    { disease: "Kidney Disease", risk: 25, severity: "low" },
  ]

  const recommendations = [
    {
      title: "Regular Physical Exercise",
      description: "Aim for 150 minutes of moderate exercise per week to improve insulin sensitivity.",
      priority: "High",
    },
    {
      title: "Dietary Changes",
      description: "Reduce sugar and refined carbohydrates. Increase fiber intake.",
      priority: "High",
    },
    {
      title: "Regular Check-ups",
      description: "Get fasting blood sugar tested every 3 months.",
      priority: "Medium",
    },
    {
      title: "Weight Management",
      description: "Aim to achieve a BMI between 18.5 and 24.9.",
      priority: "Medium",
    },
  ]

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "high":
        return <AlertCircle className="w-5 h-5 text-destructive" />
      case "medium":
        return <AlertTriangle className="w-5 h-5 text-accent" />
      case "low":
        return <CheckCircle className="w-5 h-5 text-green-500" />
      default:
        return null
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "from-destructive/20 to-destructive/10 border-destructive/30"
      case "medium":
        return "from-accent/20 to-accent/10 border-accent/30"
      case "low":
        return "from-green-500/20 to-green-500/10 border-green-500/30"
      default:
        return ""
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div className="mb-8" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
            <Button asChild variant="outline" className="mb-6 bg-transparent">
              <Link href="/prediction">
                <ArrowLeft className="w-4 h-4 mr-2" />
                New Assessment
              </Link>
            </Button>
            <h1 className="text-4xl font-bold mb-2">Your Health Assessment Results</h1>
            <p className="text-muted-foreground">Generated on {new Date().toLocaleDateString()}</p>
          </motion.div>

          {/* Disease Risk Overview */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="mb-8">
            <h2 className="text-2xl font-bold mb-6">Disease Risk Assessment</h2>
            <div className="space-y-4">
              {riskData.map((data, idx) => (
                <motion.div
                  key={data.disease}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Card className={`bg-gradient-to-r ${getSeverityColor(data.severity)} border`}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          {getSeverityIcon(data.severity)}
                          <div>
                            <h3 className="font-semibold text-lg">{data.disease}</h3>
                            <p className="text-sm text-muted-foreground capitalize">{data.severity} Risk</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-3xl font-bold text-primary">{data.risk}%</div>
                        </div>
                      </div>

                      {/* Risk Bar */}
                      <div className="w-full bg-secondary/50 rounded-full h-2 overflow-hidden">
                        <motion.div
                          className={`h-full ${
                            data.severity === "high"
                              ? "bg-destructive"
                              : data.severity === "medium"
                                ? "bg-accent"
                                : "bg-green-500"
                          }`}
                          initial={{ width: 0 }}
                          animate={{ width: `${data.risk}%` }}
                          transition={{ duration: 1, delay: idx * 0.2 }}
                        />
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Recommendations */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mb-8">
            <h2 className="text-2xl font-bold mb-6">Personalized Recommendations</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {recommendations.map((rec, idx) => (
                <motion.div
                  key={rec.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + idx * 0.05 }}
                >
                  <Card>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <CardTitle className="text-lg">{rec.title}</CardTitle>
                        <span
                          className={`text-xs px-2 py-1 rounded-full ${
                            rec.priority === "High" ? "bg-destructive/10 text-destructive" : "bg-accent/10 text-accent"
                          }`}
                        >
                          {rec.priority}
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">{rec.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Button size="lg" className="flex-1">
              <Download className="w-4 h-4 mr-2" />
              Download PDF Report
            </Button>
            <Button size="lg" variant="outline" className="flex-1 bg-transparent">
              <Share2 className="w-4 h-4 mr-2" />
              Share Results
            </Button>
          </motion.div>

          {/* Disclaimer */}
          <motion.div
            className="mt-12 p-4 bg-secondary/30 rounded-lg border border-border"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <p className="text-sm text-muted-foreground">
              <strong>Disclaimer:</strong> This assessment is for informational purposes only and should not be used as
              a substitute for professional medical advice. Please consult with a healthcare professional for accurate
              diagnosis and treatment.
            </p>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
