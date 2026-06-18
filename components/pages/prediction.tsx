"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { ChevronRight, ChevronLeft, Loader2 } from "lucide-react"

const healthSections = [
  {
    title: "Personal Information",
    description: "Basic demographics and measurements",
    fields: [
      { name: "age", label: "Age", type: "number", min: 1, max: 120, required: true },
      { name: "gender", label: "Gender", type: "select", options: ["Male", "Female", "Other"], required: true },
      { name: "weight", label: "Weight (kg)", type: "number", min: 20, max: 200, required: true },
      { name: "height", label: "Height (cm)", type: "number", min: 100, max: 250, required: true },
    ],
  },
  {
    title: "Vital Signs",
    description: "Blood pressure, sugar levels, and more",
    fields: [
      {
        name: "bloodPressure",
        label: "Blood Pressure (systolic/diastolic)",
        type: "text",
        placeholder: "120/80",
        required: true,
      },
      { name: "bloodSugar", label: "Blood Sugar Level (mg/dL)", type: "number", min: 50, max: 500, required: true },
      { name: "cholesterol", label: "Cholesterol (mg/dL)", type: "number", min: 0, max: 500, required: false },
      { name: "heartRate", label: "Heart Rate (bpm)", type: "number", min: 30, max: 200, required: false },
    ],
  },
  {
    title: "Symptoms",
    description: "Select any symptoms you're experiencing",
    fields: [
      {
        name: "symptoms",
        label: "Symptoms",
        type: "checkbox-group",
        options: [
          "Fatigue",
          "Frequent Urination",
          "Chest Pain",
          "Shortness of Breath",
          "Increased Thirst",
          "Blurred Vision",
          "Swelling in Legs",
          "Persistent Cough",
        ],
        required: false,
      },
    ],
  },
  {
    title: "Lifestyle Factors",
    description: "Your habits and daily activities",
    fields: [
      {
        name: "smoking",
        label: "Smoking Status",
        type: "select",
        options: ["Never", "Former", "Current"],
        required: true,
      },
      {
        name: "alcohol",
        label: "Alcohol Consumption",
        type: "select",
        options: ["Never", "Rarely", "Occasionally", "Regularly"],
        required: true,
      },
      {
        name: "exercise",
        label: "Exercise Frequency (per week)",
        type: "number",
        min: 0,
        max: 7,
        required: true,
      },
      {
        name: "diet",
        label: "Diet Type",
        type: "select",
        options: ["Balanced", "High Carbs", "High Fat", "Vegetarian"],
        required: true,
      },
    ],
  },
  {
    title: "Medical History",
    description: "Family history and previous conditions",
    fields: [
      {
        name: "familyHistory",
        label: "Family History",
        type: "checkbox-group",
        options: ["Diabetes", "Heart Disease", "Hypertension", "Kidney Disease", "Stroke", "Cancer"],
        required: false,
      },
      {
        name: "previousDiseases",
        label: "Previous Diagnoses",
        type: "checkbox-group",
        options: ["Diabetes", "Hypertension", "Heart Disease", "Thyroid", "Asthma", "Other"],
        required: false,
      },
    ],
  },
]

export function Prediction() {
  const [currentStep, setCurrentStep] = useState(0)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState<Record<string, any>>({})
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleInputChange = (name: string, value: any) => {
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors[name]
        return newErrors
      })
    }
  }

  const handleCheckboxChange = (name: string, value: string) => {
    const current = formData[name] || []
    const updated = current.includes(value) ? current.filter((v: string) => v !== value) : [...current, value]
    handleInputChange(name, updated)
  }

  const validateStep = () => {
    const newErrors: Record<string, string> = {}
    const section = healthSections[currentStep]

    section.fields.forEach((field) => {
      if (field.required && !formData[field.name]) {
        newErrors[field.name] = `${field.label} is required`
      }
    })

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    if (validateStep()) {
      if (currentStep < healthSections.length - 1) {
        setCurrentStep(currentStep + 1)
      }
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async () => {
    if (validateStep()) {
      setLoading(true)
      await new Promise((resolve) => setTimeout(resolve, 2000))
      setLoading(false)
      console.log("Form submitted:", formData)
    }
  }

  const currentSection = healthSections[currentStep]
  const progress = ((currentStep + 1) / healthSections.length) * 100

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-12 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Progress Bar */}
          <motion.div className="mb-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-2xl font-bold">Health Assessment</h1>
              <span className="text-sm text-muted-foreground">
                Step {currentStep + 1} of {healthSections.length}
              </span>
            </div>
            <div className="w-full bg-secondary rounded-full h-2 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-primary to-accent"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </motion.div>

          {/* Form Card */}
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">{currentSection.title}</CardTitle>
                <CardDescription>{currentSection.description}</CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                {currentSection.fields.map((field, idx) => (
                  <motion.div
                    key={field.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    {field.type === "text" && (
                      <div>
                        <label className="block text-sm font-medium mb-2">{field.label}</label>
                        <input
                          type="text"
                          placeholder={field.placeholder}
                          value={formData[field.name] || ""}
                          onChange={(e) => handleInputChange(field.name, e.target.value)}
                          className="w-full px-4 py-2 rounded-lg border border-input bg-background focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                        />
                        {errors[field.name] && <p className="text-xs text-destructive mt-1">{errors[field.name]}</p>}
                      </div>
                    )}

                    {field.type === "number" && (
                      <div>
                        <label className="block text-sm font-medium mb-2">{field.label}</label>
                        <input
                          type="number"
                          min={field.min}
                          max={field.max}
                          value={formData[field.name] || ""}
                          onChange={(e) => handleInputChange(field.name, e.target.value)}
                          className="w-full px-4 py-2 rounded-lg border border-input bg-background focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                        />
                        {errors[field.name] && <p className="text-xs text-destructive mt-1">{errors[field.name]}</p>}
                      </div>
                    )}

                    {field.type === "select" && (
                      <div>
                        <label className="block text-sm font-medium mb-2">{field.label}</label>
                        <select
                          value={formData[field.name] || ""}
                          onChange={(e) => handleInputChange(field.name, e.target.value)}
                          className="w-full px-4 py-2 rounded-lg border border-input bg-background focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all cursor-pointer"
                        >
                          <option value="">Select an option</option>
                          {field.options?.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                        {errors[field.name] && <p className="text-xs text-destructive mt-1">{errors[field.name]}</p>}
                      </div>
                    )}

                    {field.type === "checkbox-group" && (
                      <div>
                        <label className="block text-sm font-medium mb-3">{field.label}</label>
                        <div className="grid grid-cols-2 gap-3">
                          {field.options?.map((opt) => (
                            <label
                              key={opt}
                              className="flex items-center gap-3 cursor-pointer p-2 rounded-lg hover:bg-secondary/50 transition-colors"
                            >
                              <input
                                type="checkbox"
                                checked={(formData[field.name] || []).includes(opt)}
                                onChange={() => handleCheckboxChange(field.name, opt)}
                                className="w-4 h-4 rounded border-input cursor-pointer"
                              />
                              <span className="text-sm">{opt}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Navigation Buttons */}
          <motion.div
            className="flex gap-4 mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Button
              onClick={handlePrevious}
              disabled={currentStep === 0}
              variant="outline"
              className="flex-1 bg-transparent"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Previous
            </Button>

            {currentStep === healthSections.length - 1 ? (
              <Button onClick={handleSubmit} disabled={loading} className="flex-1">
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <ChevronRight className="w-4 h-4 ml-2" />
                    Get Results
                  </>
                )}
              </Button>
            ) : (
              <Button onClick={handleNext} className="flex-1">
                Next
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            )}
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
