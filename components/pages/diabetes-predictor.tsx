"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { useState } from "react"
import { Activity, AlertCircle, Loader2 } from "lucide-react"
import { useRouter } from "next/navigation"
import { predictionsAPI } from "@/lib/api-client"

const sliderConfig = {
  age: { min: 20, max: 100, step: 1 },
  bmi: { min: 15, max: 40, step: 0.1 },
  bloodPressure: { min: 80, max: 180, step: 1 },
  glucoseLevel: { min: 70, max: 300, step: 1 },
  insulinLevel: { min: 0, max: 300, step: 1 },
  pregnancies: { min: 0, max: 15, step: 1 },
}

const riskRecommendations: Record<string, string[]> = {
  high: [
    "Consult your doctor immediately",
    "Increase physical activity",
    "Monitor diet carefully",
    "Regular glucose testing",
  ],
  moderate: ["Schedule a check-up", "Increase exercise", "Maintain healthy weight"],
  low: ["Maintain current lifestyle", "Regular health check-ups", "Stay active"],
}

export function DiabetesPredictor() {
  const [formData, setFormData] = useState({
    age: 50,
    bmi: 25,
    bloodPressure: 120,
    glucoseLevel: 100,
    insulinLevel: 0,
    pregnancies: 0,
    familyHistory: false,
  })

  const [result, setResult] = useState<{ risk: number; status: string } | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()

  const predictDiabetes = async () => {
    setLoading(true)
    setError("")
    try {
      const response = await predictionsAPI.create({
        diseaseType: "diabetes",
        inputData: {
          age: formData.age,
          bmi: formData.bmi,
          glucose: formData.glucoseLevel,
          familyHistory: { diabetes: formData.familyHistory },
          lifestyle: { exercise: "moderate", diet: "average", stress: "moderate" },
        },
      })

      setResult({
        risk: response.data.riskScore,
        status: response.data.riskLevel.toLowerCase(), // normalize for comparison
      })

      sessionStorage.setItem("lastPredictionId", response.data._id)
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to calculate risk. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  const getRecommendationStatus = (status: string) => {
    if (status.includes("high")) return "high"
    if (status.includes("moderate")) return "moderate"
    return "low"
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <motion.main className="py-12 px-4" variants={containerVariants} initial="hidden" animate="visible">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div variants={itemVariants} className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <Activity className="w-8 h-8 text-primary" />
              <h1 className="text-4xl font-bold">Diabetes Risk Assessment</h1>
            </div>
            <p className="text-muted-foreground">
              Get a personalized diabetes risk assessment based on your health metrics
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Form */}
            <motion.div variants={itemVariants} className="lg:col-span-2">
              <Card className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-md border border-white/20 dark:border-slate-700/30">
                <CardHeader>
                  <CardTitle>Enter Your Health Information</CardTitle>
                  <CardDescription>Fill in your health metrics for accurate assessment</CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {Object.entries(sliderConfig).map(([key, { min, max, step }]) => (
                    <div key={key}>
                      <label className="text-sm font-medium mb-3 block">
                        {key.charAt(0).toUpperCase() + key.slice(1)}: {formData[key as keyof typeof formData]}
                        {key === "bmi" ? " kg/m²" : key === "bloodPressure" ? " mmHg" : key === "glucoseLevel" ? " mg/dL" : ""}
                      </label>
                      <Slider
                        value={[formData[key as keyof typeof formData] as number]}
                        onValueChange={(value) => setFormData({ ...formData, [key]: value[0] })}
                        min={min}
                        max={max}
                        step={step}
                        className="w-full"
                      />
                    </div>
                  ))}

                  <div className="flex items-center gap-3">
                    <Checkbox
                      id="family-history"
                      checked={formData.familyHistory}
                      onCheckedChange={(checked) => setFormData({ ...formData, familyHistory: checked as boolean })}
                    />
                    <label htmlFor="family-history" className="text-sm font-medium cursor-pointer">
                      Family History of Diabetes
                    </label>
                  </div>

                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 rounded-lg text-sm"
                    >
                      {error}
                    </motion.div>
                  )}

                  <Button onClick={predictDiabetes} size="lg" className="w-full" disabled={loading}>
                    {loading ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Calculating...</> : "Assess Risk"}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            {/* Result */}
            <motion.div variants={itemVariants}>
              {result ? (
                <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20 sticky top-20">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <AlertCircle className="w-5 h-5 text-primary" />
                      Risk Assessment
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="text-center">
                      <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-4">
                        <span className="text-3xl font-bold text-white">{result.risk}%</span>
                      </div>
                      <p className="text-lg font-semibold">{result.status.toUpperCase()}</p>
                    </div>

                    <div className="space-y-3 text-sm">
                      <p className="font-medium">
                        Recommendations:
                      </p>
                      <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                        {riskRecommendations[getRecommendationStatus(result.status)].map((rec, i) => (
                          <li key={i}>{rec}</li>
                        ))}
                      </ul>
                    </div>

                    <Button className="w-full mt-4" onClick={() => router.push("/results")}>
                      View Full Report
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <Card className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-md border border-white/20 dark:border-slate-700/30 sticky top-20">
                  <CardHeader>
                    <CardTitle>About This Assessment</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4 text-sm text-muted-foreground">
                    <p>This tool uses machine learning to predict diabetes risk based on health metrics.</p>
                    <p>Results are indicative and should not replace professional medical advice.</p>
                    <p>Consult your healthcare provider for accurate diagnosis and treatment.</p>
                  </CardContent>
                </Card>
              )}
            </motion.div>
          </div>
        </div>
      </motion.main>
      <Footer />
    </div>
  )
}
