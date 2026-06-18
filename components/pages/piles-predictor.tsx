"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useState } from "react"
import { AlertTriangle } from "lucide-react"

export function PilesPredictor() {
  const [formData, setFormData] = useState({
    bleeding: false,
    pain: false,
    itching: false,
    constipation: false,
    diet: "average",
    waterIntake: "low",
    fibreIntake: "low",
    sedentaryLifestyle: false,
    pregnantOrPostpartum: false,
    heavyLiftingWork: false,
    age: 40,
  })

  const [result, setResult] = useState<{ risk: number; status: string } | null>(null)

  const predictPiles = () => {
    let risk = 10
    if (formData.bleeding) risk += 20
    if (formData.pain) risk += 15
    if (formData.itching) risk += 15
    if (formData.constipation) risk += 20
    if (formData.diet === "poor") risk += 15
    if (formData.waterIntake === "low") risk += 15
    if (formData.fibreIntake === "low") risk += 20
    if (formData.sedentaryLifestyle) risk += 10
    if (formData.pregnantOrPostpartum) risk += 15
    if (formData.heavyLiftingWork) risk += 10
    if (formData.age > 50) risk += 10

    risk = Math.min(100, risk)

    const status = risk > 70 ? "Very High Risk" : risk > 50 ? "High Risk" : risk > 30 ? "Moderate Risk" : "Low Risk"

    setResult({ risk: Math.round(risk), status })
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <motion.main className="py-12 px-4" variants={containerVariants} initial="hidden" animate="visible">
        <div className="max-w-4xl mx-auto">
          <motion.div variants={itemVariants} className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <AlertTriangle className="w-8 h-8 text-primary" />
              <h1 className="text-4xl font-bold">Piles (Hemorrhoids) Risk Assessment</h1>
            </div>
            <p className="text-muted-foreground">Evaluate your risk and get personalized prevention strategies</p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-6">
            <motion.div variants={itemVariants} className="lg:col-span-2">
              <Card className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-md border border-white/20 dark:border-slate-700/30">
                <CardHeader>
                  <CardTitle>Health Assessment</CardTitle>
                  <CardDescription>Symptoms and lifestyle factors</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    <label className="text-sm font-medium">Age</label>
                    <input
                      type="number"
                      value={formData.age}
                      onChange={(e) => setFormData({ ...formData, age: Number.parseInt(e.target.value) })}
                      className="w-full px-4 py-2 rounded-lg border border-input bg-background focus:ring-2 focus:ring-primary outline-none"
                      min="18"
                      max="100"
                    />
                  </div>

                  <div className="space-y-3">
                    <p className="text-sm font-medium">Current Symptoms</p>
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <Checkbox
                          id="bleeding"
                          checked={formData.bleeding}
                          onCheckedChange={(checked) => setFormData({ ...formData, bleeding: checked as boolean })}
                        />
                        <label htmlFor="bleeding" className="text-sm cursor-pointer">
                          Bleeding during bowel movements
                        </label>
                      </div>
                      <div className="flex items-center gap-3">
                        <Checkbox
                          id="pain"
                          checked={formData.pain}
                          onCheckedChange={(checked) => setFormData({ ...formData, pain: checked as boolean })}
                        />
                        <label htmlFor="pain" className="text-sm cursor-pointer">
                          Pain or discomfort
                        </label>
                      </div>
                      <div className="flex items-center gap-3">
                        <Checkbox
                          id="itching"
                          checked={formData.itching}
                          onCheckedChange={(checked) => setFormData({ ...formData, itching: checked as boolean })}
                        />
                        <label htmlFor="itching" className="text-sm cursor-pointer">
                          Itching sensation
                        </label>
                      </div>
                      <div className="flex items-center gap-3">
                        <Checkbox
                          id="constipation"
                          checked={formData.constipation}
                          onCheckedChange={(checked) => setFormData({ ...formData, constipation: checked as boolean })}
                        />
                        <label htmlFor="constipation" className="text-sm cursor-pointer">
                          Chronic constipation
                        </label>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-sm font-medium">Diet Quality</label>
                    <RadioGroup value={formData.diet} onValueChange={(val) => setFormData({ ...formData, diet: val })}>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="good" id="diet-good" />
                        <label htmlFor="diet-good" className="cursor-pointer text-sm">
                          Good
                        </label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="average" id="diet-average" />
                        <label htmlFor="diet-average" className="cursor-pointer text-sm">
                          Average
                        </label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="poor" id="diet-poor" />
                        <label htmlFor="diet-poor" className="cursor-pointer text-sm">
                          Poor
                        </label>
                      </div>
                    </RadioGroup>
                  </div>

                  <div className="space-y-3">
                    <label className="text-sm font-medium">Daily Water Intake</label>
                    <RadioGroup
                      value={formData.waterIntake}
                      onValueChange={(val) => setFormData({ ...formData, waterIntake: val })}
                    >
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="high" id="water-high" />
                        <label htmlFor="water-high" className="cursor-pointer text-sm">
                          {">"} 2 liters/day
                        </label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="moderate" id="water-moderate" />
                        <label htmlFor="water-moderate" className="cursor-pointer text-sm">
                          1-2 liters/day
                        </label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="low" id="water-low" />
                        <label htmlFor="water-low" className="cursor-pointer text-sm">
                          {"<"} 1 liter/day
                        </label>
                      </div>
                    </RadioGroup>
                  </div>

                  <div className="space-y-3">
                    <label className="text-sm font-medium">Fiber Intake</label>
                    <RadioGroup
                      value={formData.fibreIntake}
                      onValueChange={(val) => setFormData({ ...formData, fibreIntake: val })}
                    >
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="high" id="fibre-high" />
                        <label htmlFor="fibre-high" className="cursor-pointer text-sm">
                          High
                        </label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="moderate" id="fibre-moderate" />
                        <label htmlFor="fibre-moderate" className="cursor-pointer text-sm">
                          Moderate
                        </label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="low" id="fibre-low" />
                        <label htmlFor="fibre-low" className="cursor-pointer text-sm">
                          Low
                        </label>
                      </div>
                    </RadioGroup>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <Checkbox
                        id="sedentary"
                        checked={formData.sedentaryLifestyle}
                        onCheckedChange={(checked) =>
                          setFormData({ ...formData, sedentaryLifestyle: checked as boolean })
                        }
                      />
                      <label htmlFor="sedentary" className="text-sm cursor-pointer">
                        Sedentary lifestyle
                      </label>
                    </div>
                    <div className="flex items-center gap-3">
                      <Checkbox
                        id="lifting"
                        checked={formData.heavyLiftingWork}
                        onCheckedChange={(checked) =>
                          setFormData({ ...formData, heavyLiftingWork: checked as boolean })
                        }
                      />
                      <label htmlFor="lifting" className="text-sm cursor-pointer">
                        Heavy lifting work
                      </label>
                    </div>
                  </div>

                  <Button onClick={predictPiles} size="lg" className="w-full">
                    Assess Risk
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
              {result ? (
                <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20 sticky top-20">
                  <CardHeader>
                    <CardTitle>Risk Assessment</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="text-center">
                      <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-4">
                        <span className="text-3xl font-bold text-white">{result.risk}%</span>
                      </div>
                      <p className="text-lg font-semibold">{result.status}</p>
                    </div>

                    <div className="space-y-3 text-sm">
                      <p className="font-medium">Prevention Tips:</p>
                      <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                        <li>Increase fiber intake gradually</li>
                        <li>Drink plenty of water</li>
                        <li>Exercise regularly</li>
                        <li>Avoid straining</li>
                        <li>Don't delay bowel movements</li>
                        <li>Consult doctor if symptoms persist</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              ) : null}
            </motion.div>
          </div>
        </div>
      </motion.main>
      <Footer />
    </div>
  )
}
