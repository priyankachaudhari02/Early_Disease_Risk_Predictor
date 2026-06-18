"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useState } from "react"
import { AlertCircle } from "lucide-react"

type FormData = {
  age: number
  gender: string
  smoking: boolean
  alcoholConsumption: boolean
  familyHistory: boolean
  sunExposure: boolean
  diet: string
  physicalActivity: string
}

export function CancerPredictor() {
  const [formData, setFormData] = useState<FormData>({
    age: 50,
    gender: "male",
    smoking: false,
    alcoholConsumption: false,
    familyHistory: false,
    sunExposure: false,
    diet: "average",
    physicalActivity: "moderate",
  })

  const [result, setResult] = useState<{ risk: number; status: string } | null>(null)

  const predictCancer = () => {
    let risk = 15
    if (formData.smoking) risk += 25
    if (formData.alcoholConsumption) risk += 15
    if (formData.familyHistory) risk += 20
    if (formData.sunExposure) risk += 15
    if (formData.diet === "poor") risk += 10
    if (formData.physicalActivity === "sedentary") risk += 10
    if (formData.age > 60) risk += 10

    risk = Math.min(100, risk)

    const status =
      risk > 60 ? "High Risk" : risk > 40 ? "Moderate Risk" : risk > 20 ? "Low Risk" : "Very Low Risk"

    setResult({ risk: Math.round(risk), status })
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  // Data-driven checkbox and radio fields
  const checkboxFields = [
    { key: "smoking", label: "Current or Former Smoker" },
    { key: "alcoholConsumption", label: "Regular Alcohol Consumption" },
    { key: "familyHistory", label: "Family History of Cancer" },
    { key: "sunExposure", label: "Frequent Sun Exposure" },
  ] as const

  const radioFields = [
    {
      key: "diet",
      label: "Diet Quality",
      options: ["excellent", "good", "average", "poor"],
    },
    {
      key: "physicalActivity",
      label: "Physical Activity Level",
      options: ["sedentary", "light", "moderate", "vigorous"],
    },
  ] as const

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <motion.main className="py-12 px-4" variants={containerVariants} initial="hidden" animate="visible">
        <div className="max-w-4xl mx-auto">
          <motion.div variants={itemVariants} className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <AlertCircle className="w-8 h-8 text-primary" />
              <h1 className="text-4xl font-bold">Cancer Risk Screening</h1>
            </div>
            <p className="text-muted-foreground">
              Evaluate your cancer risk factors and get personalized recommendations
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-6">
            <motion.div variants={itemVariants} className="lg:col-span-2 space-y-6">
              <Card className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-md border border-white/20 dark:border-slate-700/30">
                <CardHeader>
                  <CardTitle>Risk Assessment Questionnaire</CardTitle>
                  <CardDescription>Answer questions about your lifestyle and health</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    <label className="text-sm font-medium">Age</label>
                    <input
                      type="number"
                      value={formData.age}
                      onChange={(e) =>
                        setFormData({ ...formData, age: Number.parseInt(e.target.value) })
                      }
                      className="w-full px-4 py-2 rounded-lg border border-input bg-background focus:ring-2 focus:ring-primary outline-none"
                      min={18}
                      max={100}
                    />
                  </div>

                  <div className="space-y-3">
                    <label className="text-sm font-medium">Gender</label>
                    <RadioGroup
                      value={formData.gender}
                      onValueChange={(val) => setFormData({ ...formData, gender: val })}
                    >
                      {["male", "female"].map((gender) => (
                        <div key={gender} className="flex items-center gap-2">
                          <RadioGroupItem value={gender} id={gender} />
                          <label htmlFor={gender} className="cursor-pointer text-sm">
                            {gender.charAt(0).toUpperCase() + gender.slice(1)}
                          </label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>

                  {/* Render checkboxes */}
                  {checkboxFields.map((field) => (
                    <div key={field.key} className="flex items-center gap-3">
                      <Checkbox
                        id={field.key}
                        checked={formData[field.key]}
                        onCheckedChange={(checked) =>
                          setFormData({ ...formData, [field.key]: checked as boolean })
                        }
                      />
                      <label htmlFor={field.key} className="text-sm font-medium cursor-pointer">
                        {field.label}
                      </label>
                    </div>
                  ))}

                  {/* Render radio groups */}
                  {radioFields.map((field) => (
                    <div key={field.key} className="space-y-3">
                      <label className="text-sm font-medium">{field.label}</label>
                      <RadioGroup
                        value={formData[field.key]}
                        onValueChange={(val) => setFormData({ ...formData, [field.key]: val })}
                      >
                        <div className="flex items-center gap-2 flex-wrap">
                          {field.options.map((option) => (
                            <div key={option} className="flex items-center gap-2">
                              <RadioGroupItem value={option} id={`${field.key}-${option}`} />
                              <label htmlFor={`${field.key}-${option}`} className="cursor-pointer text-sm">
                                {option.charAt(0).toUpperCase() + option.slice(1)}
                              </label>
                            </div>
                          ))}
                        </div>
                      </RadioGroup>
                    </div>
                  ))}

                  <Button onClick={predictCancer} size="lg" className="w-full">
                    Get Risk Assessment
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
              {result ? (
                <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20 sticky top-20">
                  <CardHeader>
                    <CardTitle>Your Risk Profile</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="text-center">
                      <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-4">
                        <span className="text-3xl font-bold text-white">{result.risk}%</span>
                      </div>
                      <p className="text-lg font-semibold">{result.status}</p>
                    </div>

                    <div className="space-y-3 text-sm">
                      <p className="font-medium">Prevention Strategies:</p>
                      <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                        <li>Regular health screenings</li>
                        <li>Healthy diet and exercise</li>
                        <li>Avoid tobacco and limit alcohol</li>
                        <li>Sun protection</li>
                        <li>Stress management</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-md border border-white/20 dark:border-slate-700/30 sticky top-20">
                  <CardHeader>
                    <CardTitle>About Cancer Screening</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4 text-sm text-muted-foreground">
                    <p>This assessment evaluates lifestyle and genetic factors related to cancer risk.</p>
                    <p>Regular screening and early detection are key to cancer prevention.</p>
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
