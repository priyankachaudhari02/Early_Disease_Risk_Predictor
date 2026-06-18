"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { useState } from "react"
import { Scale, Loader2 } from "lucide-react"
import { healthAPI } from "@/lib/api-client"

export function BMICalculator() {
  const [height, setHeight] = useState(170)
  const [weight, setWeight] = useState(70)
  const [unit, setUnit] = useState<"metric" | "imperial">("metric")
  const [bmiResult, setBmiResult] = useState<{ bmi: number; category: string } | null>(null)
  const [loading, setLoading] = useState(false)

  const calculateBMI = async () => {
    setLoading(true)
    try {
      const heightInCm = unit === "metric" ? height : Math.round(height * 2.54)
      const weightInKg = unit === "metric" ? weight : Math.round(weight * 0.453592)

      const response = await healthAPI.calculateBMI({
        height: heightInCm,
        weight: weightInKg,
      })

      setBmiResult({
        bmi: Number.parseFloat(response.data.bmi),
        category: response.data.category,
      })
    } catch (error) {
      console.error("Failed to calculate BMI:", error)
    } finally {
      setLoading(false)
    }
  }

  const getBMIColor = (category: string) => {
    switch (category) {
      case "underweight":
        return "from-blue-500 to-blue-600"
      case "normal":
        return "from-green-500 to-green-600"
      case "overweight":
        return "from-yellow-500 to-yellow-600"
      case "obese":
        return "from-red-500 to-red-600"
      default:
        return "from-gray-500 to-gray-600"
    }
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

  // Reusable Slider Component
  const MeasurementSlider = ({
    label,
    value,
    min,
    max,
    onChange,
    unitLabel,
  }: {
    label: string
    value: number
    min: number
    max: number
    onChange: (val: number) => void
    unitLabel: string
  }) => (
    <div>
      <label className="text-sm font-medium mb-3 block">
        {label}: {value} {unitLabel}
      </label>
      <input
        type="range"
        value={value}
        onChange={(e) => onChange(Number.parseInt(e.target.value))}
        min={min}
        max={max}
        className="w-full"
      />
    </div>
  )

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <motion.main className="py-12 px-4" variants={containerVariants} initial="hidden" animate="visible">
        <div className="max-w-4xl mx-auto">
          <motion.div variants={itemVariants} className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <Scale className="w-8 h-8 text-primary" />
              <h1 className="text-4xl font-bold">BMI Calculator</h1>
            </div>
            <p className="text-muted-foreground">Calculate your Body Mass Index and understand your weight category</p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-6">
            <motion.div variants={itemVariants} className="lg:col-span-2 space-y-6">
              <Card className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-md border border-white/20 dark:border-slate-700/30">
                <CardHeader>
                  <CardTitle>Enter Your Measurements</CardTitle>
                  <CardDescription>Choose your preferred unit of measurement</CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  <div className="flex gap-4">
                    <Button
                      variant={unit === "metric" ? "default" : "outline"}
                      onClick={() => setUnit("metric")}
                      className="flex-1"
                    >
                      Metric (kg, cm)
                    </Button>
                    <Button
                      variant={unit === "imperial" ? "default" : "outline"}
                      onClick={() => setUnit("imperial")}
                      className="flex-1"
                    >
                      Imperial (lbs, in)
                    </Button>
                  </div>

                  {unit === "metric" ? (
                    <>
                      <MeasurementSlider label="Height" value={height} min={100} max={250} onChange={setHeight} unitLabel="cm" />
                      <MeasurementSlider label="Weight" value={weight} min={30} max={200} onChange={setWeight} unitLabel="kg" />
                    </>
                  ) : (
                    <>
                      <MeasurementSlider label="Height" value={height} min={36} max={84} onChange={setHeight} unitLabel="in" />
                      <MeasurementSlider label="Weight" value={weight} min={66} max={440} onChange={setWeight} unitLabel="lbs" />
                    </>
                  )}
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-background to-secondary/30">
                <CardHeader>
                  <CardTitle>BMI Chart Reference</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { label: "Underweight", range: "BMI < 18.5", color: "bg-blue-100 dark:bg-blue-900/30" },
                      { label: "Normal Weight", range: "BMI 18.5 - 24.9", color: "bg-green-100 dark:bg-green-900/30" },
                      { label: "Overweight", range: "BMI 25 - 29.9", color: "bg-yellow-100 dark:bg-yellow-900/30" },
                      { label: "Obese", range: "BMI ≥ 30", color: "bg-red-100 dark:bg-red-900/30" },
                    ].map((item) => (
                      <div key={item.label} className={`flex justify-between p-3 rounded-lg ${item.color}`}>
                        <span className="font-medium">{item.label}</span>
                        <span className="text-sm">{item.range}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Button onClick={calculateBMI} disabled={loading} className="w-full">
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Calculating...
                  </>
                ) : (
                  "Calculate BMI"
                )}
              </Button>
            </motion.div>

            <motion.div variants={itemVariants}>
              {bmiResult ? (
                <Card className={`bg-gradient-to-br ${getBMIColor(bmiResult.category)} text-white sticky top-20`}>
                  <CardHeader>
                    <CardTitle className="text-white">Your BMI</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="text-center">
                      <div className="text-5xl font-bold mb-2">{bmiResult.bmi}</div>
                      <p className="text-lg opacity-90 capitalize">{bmiResult.category}</p>
                    </div>

                    <div className="space-y-3 text-sm">
                      <p className="font-medium">Health Recommendations:</p>
                      {bmiResult.category === "underweight" && (
                        <ul className="list-disc list-inside space-y-1">
                          <li>Eat nutrient-rich foods</li>
                          <li>Include healthy fats</li>
                          <li>Strength training</li>
                        </ul>
                      )}
                      {bmiResult.category === "normal" && (
                        <ul className="list-disc list-inside space-y-1">
                          <li>Maintain current habits</li>
                          <li>Stay active</li>
                          <li>Balanced diet</li>
                        </ul>
                      )}
                      {bmiResult.category === "overweight" && (
                        <ul className="list-disc list-inside space-y-1">
                          <li>Increase physical activity</li>
                          <li>Watch calorie intake</li>
                          <li>Consult nutritionist</li>
                        </ul>
                      )}
                      {bmiResult.category === "obese" && (
                        <ul className="list-disc list-inside space-y-1">
                          <li>Start exercise program</li>
                          <li>Dietary changes</li>
                          <li>Consult healthcare provider</li>
                        </ul>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-md border border-white/20 dark:border-slate-700/30 sticky top-20">
                  <CardHeader>
                    <CardTitle>Enter Your Measurements</CardTitle>
                    <CardDescription>Choose your preferred unit of measurement</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-8">
                    <div className="flex gap-4">
                      <Button variant={unit === "metric" ? "default" : "outline"} onClick={() => setUnit("metric")} className="flex-1">
                        Metric (kg, cm)
                      </Button>
                      <Button variant={unit === "imperial" ? "default" : "outline"} onClick={() => setUnit("imperial")} className="flex-1">
                        Imperial (lbs, in)
                      </Button>
                    </div>
                    {unit === "metric" ? (
                      <>
                        <MeasurementSlider label="Height" value={height} min={100} max={250} onChange={setHeight} unitLabel="cm" />
                        <MeasurementSlider label="Weight" value={weight} min={30} max={200} onChange={setWeight} unitLabel="kg" />
                      </>
                    ) : (
                      <>
                        <MeasurementSlider label="Height" value={height} min={36} max={84} onChange={setHeight} unitLabel="in" />
                        <MeasurementSlider label="Weight" value={weight} min={66} max={440} onChange={setWeight} unitLabel="lbs" />
                      </>
                    )}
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
