"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { useState } from "react"
import { Droplet } from "lucide-react"

export function KidneyPredictor() {
  const [formData, setFormData] = useState({
    age: 50,
    bloodPressure: 120,
    creatinine: 1.0,
    bun: 20,
    eGFR: 80,
    proteinuria: false,
    diabetes: false,
    hypertension: false,
    familyHistory: false,
  })

  const [result, setResult] = useState<{ risk: number; status: string } | null>(null)

  const predictKidneyDisease = () => {
    let risk = 10
    if (formData.eGFR < 60) risk += 30
    if (formData.proteinuria) risk += 25
    if (formData.creatinine > 1.3) risk += 20
    if (formData.diabetes) risk += 25
    if (formData.hypertension) risk += 20
    if (formData.familyHistory) risk += 15
    if (formData.age > 65) risk += 10

    risk = Math.min(100, risk)

    const status = risk > 70 ? "High Risk" : risk > 50 ? "Moderate Risk" : risk > 30 ? "Low Risk" : "Very Low Risk"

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
              <Droplet className="w-8 h-8 text-primary" />
              <h1 className="text-4xl font-bold">Kidney Disease Risk Assessment</h1>
            </div>
            <p className="text-muted-foreground">
              Evaluate your kidney health based on lab values and lifestyle factors
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-6">
            <motion.div variants={itemVariants} className="lg:col-span-2">
              <Card className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-md border border-white/20 dark:border-slate-700/30">
                <CardHeader>
                  <CardTitle>Enter Your Health Information</CardTitle>
                  <CardDescription>Lab results and medical history</CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  <div>
                    <label className="text-sm font-medium mb-3 block">Age: {formData.age} years</label>
                    <Slider
                      value={[formData.age]}
                      onValueChange={(value) => setFormData({ ...formData, age: value[0] })}
                      min={20}
                      max={100}
                      step={1}
                      className="w-full"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-3 block">
                      Blood Pressure (Systolic): {formData.bloodPressure} mmHg
                    </label>
                    <Slider
                      value={[formData.bloodPressure]}
                      onValueChange={(value) => setFormData({ ...formData, bloodPressure: value[0] })}
                      min={80}
                      max={180}
                      step={1}
                      className="w-full"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-3 block">
                      Serum Creatinine: {formData.creatinine.toFixed(2)} mg/dL
                    </label>
                    <Slider
                      value={[formData.creatinine]}
                      onValueChange={(value) => setFormData({ ...formData, creatinine: value[0] })}
                      min={0.5}
                      max={5}
                      step={0.1}
                      className="w-full"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-3 block">
                      BUN (Blood Urea Nitrogen): {formData.bun} mg/dL
                    </label>
                    <Slider
                      value={[formData.bun]}
                      onValueChange={(value) => setFormData({ ...formData, bun: value[0] })}
                      min={5}
                      max={100}
                      step={1}
                      className="w-full"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-3 block">eGFR (mL/min/1.73m²): {formData.eGFR}</label>
                    <Slider
                      value={[formData.eGFR]}
                      onValueChange={(value) => setFormData({ ...formData, eGFR: value[0] })}
                      min={15}
                      max={120}
                      step={1}
                      className="w-full"
                    />
                  </div>

                  <div className="flex items-center gap-3">
                    <Checkbox
                      id="proteinuria"
                      checked={formData.proteinuria}
                      onCheckedChange={(checked) => setFormData({ ...formData, proteinuria: checked as boolean })}
                    />
                    <label htmlFor="proteinuria" className="text-sm font-medium cursor-pointer">
                      Proteinuria Present
                    </label>
                  </div>

                  <div className="flex items-center gap-3">
                    <Checkbox
                      id="diabetes"
                      checked={formData.diabetes}
                      onCheckedChange={(checked) => setFormData({ ...formData, diabetes: checked as boolean })}
                    />
                    <label htmlFor="diabetes" className="text-sm font-medium cursor-pointer">
                      Diabetes Diagnosis
                    </label>
                  </div>

                  <div className="flex items-center gap-3">
                    <Checkbox
                      id="hypertension"
                      checked={formData.hypertension}
                      onCheckedChange={(checked) => setFormData({ ...formData, hypertension: checked as boolean })}
                    />
                    <label htmlFor="hypertension" className="text-sm font-medium cursor-pointer">
                      Hypertension
                    </label>
                  </div>

                  <div className="flex items-center gap-3">
                    <Checkbox
                      id="kidney-family"
                      checked={formData.familyHistory}
                      onCheckedChange={(checked) => setFormData({ ...formData, familyHistory: checked as boolean })}
                    />
                    <label htmlFor="kidney-family" className="text-sm font-medium cursor-pointer">
                      Family History of Kidney Disease
                    </label>
                  </div>

                  <Button onClick={predictKidneyDisease} size="lg" className="w-full">
                    Assess Kidney Health
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
              {result ? (
                <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20 sticky top-20">
                  <CardHeader>
                    <CardTitle>Kidney Health Status</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="text-center">
                      <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-4">
                        <span className="text-3xl font-bold text-white">{result.risk}%</span>
                      </div>
                      <p className="text-lg font-semibold">{result.status}</p>
                    </div>

                    <div className="space-y-3 text-sm">
                      <p className="font-medium">Kidney Protection Strategies:</p>
                      <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                        <li>Control blood pressure</li>
                        <li>Manage diabetes effectively</li>
                        <li>Limit salt intake</li>
                        <li>Stay hydrated</li>
                        <li>Regular kidney function tests</li>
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
