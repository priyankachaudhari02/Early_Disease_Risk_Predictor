// server/utils/predictor.js
// Rule-based disease risk predictor (cleaned + validated + safer responses)
//
// IMPORTANT: This is a rule-based *screening aid* — NOT a diagnostic tool.
// Always show a clear medical disclaimer to users and do NOT present predictions
// as definitive medical advice.

const clamp = (v, min, max) => Math.max(min, Math.min(max, v))

const safeNumber = (v, fallback = 0) => {
  const n = Number(v)
  return Number.isFinite(n) ? n : fallback
}

const computeBmi = (weightKg, heightCm) => {
  const h = safeNumber(heightCm, 0)
  if (h <= 0) return null
  const w = safeNumber(weightKg, 0)
  const bmi = w / ((h / 100) ** 2)
  return Number.isFinite(bmi) ? Math.round(bmi * 10) / 10 : null
}

const normalizeScore = (scoreRaw) => {
  // Keep score between 0 and 100
  const s = clamp(Math.round(scoreRaw), 0, 100)
  return s
}

const mapRiskLevel = (score) => {
  if (score < 30) return "low"
  if (score < 60) return "moderate"
  if (score < 80) return "high"
  return "critical"
}

// Recommendation helpers (kept simple; you can move these to separate files)
const generateDiabetesRecommendations = (score) => {
  const tips = [
    "Monitor your blood sugar regularly",
    "Follow a low-glycemic diet",
    "Exercise at least 30 minutes daily",
    "Maintain healthy weight",
    "Reduce sugar and refined carbohydrates",
  ]
  if (score >= 60) tips.push("Consult an endocrinologist for evaluation")
  return tips
}

const generateHeartRecommendations = (score) => {
  const tips = [
    "Reduce salt and saturated fat intake",
    "Exercise regularly (30 min, 5 days/week)",
    "Manage stress through relaxation techniques",
    "Quit smoking if applicable",
    "Monitor blood pressure and cholesterol",
  ]
  if (score >= 70) tips.push("Seek immediate evaluation from a cardiologist")
  return tips
}

const generateKidneyRecommendations = (score) => {
  const tips = [
    "Monitor blood pressure",
    "Reduce sodium intake",
    "Stay well-hydrated",
    "Eat balanced proteins",
    "Avoid excessive phosphorus",
  ]
  if (score >= 70) tips.push("Get kidney function tests (e.g. creatinine, GFR)")
  return tips
}

const generateCancerRecommendations = (score) => {
  const tips = [
    "Avoid smoking and secondhand smoke",
    "Limit alcohol consumption",
    "Eat plenty of fruits and vegetables",
    "Maintain healthy weight",
    "Follow age-appropriate screenings",
  ]
  if (score >= 75) tips.push("Consult a physician for screening advice")
  return tips
}

const generatePilesRecommendations = (score) => {
  const tips = [
    "Increase dietary fiber intake",
    "Drink plenty of water",
    "Avoid prolonged sitting",
    "Exercise regularly",
    "Avoid excessive spicy or irritating foods",
  ]
  if (score >= 70) tips.push("See a gastroenterologist or proctologist if symptoms persist")
  return tips
}

/**
 * Each predictor returns an object:
 * { riskScore, riskLevel, probability, modelUsed, featureImportance, recommendations, warnings, testRecommendations, nextSteps }
 *
 * probability is in [0,1].
 */

const predictDiabetes = (input) => {
  const age = safeNumber(input.age, 0)
  const glucose = safeNumber(input.glucose, 0)
  const bmi = computeBmi(input.weight, input.height)
  let score = 0
  const features = {}

  // Age (0-15)
  if (age > 45) score += 15
  else if (age > 35) score += 8
  features.age = age

  // BMI (0-20)
  if (bmi !== null) {
    if (bmi > 30) score += 20
    else if (bmi > 25) score += 10
    features.bmi = bmi
  } else {
    features.bmi = null
  }

  // Glucose (0-20)
  if (glucose > 126) score += 20
  else if (glucose > 100) score += 10
  features.glucose = glucose

  // Family history (0-15)
  if (input.familyHistory?.diabetes) score += 15
  features.familyHistory = !!input.familyHistory?.diabetes

  // Lifestyle (0-10)
  if (input.lifestyle?.exercise === "sedentary") score += 5
  if (input.lifestyle?.diet === "poor") score += 5
  features.lifestyle = {
    exercise: input.lifestyle?.exercise || null,
    diet: input.lifestyle?.diet || null,
  }

  const riskScore = normalizeScore(score)
  const probability = clamp(riskScore / 100, 0, 1)
  const riskLevel = mapRiskLevel(riskScore)

  return {
    riskScore,
    riskLevel,
    probability,
    modelUsed: "diabetes-rule-v1",
    featureImportance: features,
    recommendations: generateDiabetesRecommendations(riskScore),
    warnings: riskScore >= 60 ? ["High risk: seek medical evaluation"] : [],
    testRecommendations: ["Fasting Blood Sugar", "HbA1c Test"],
    nextSteps: [
      "Schedule a check-up with your primary care doctor",
      "Begin lifestyle modifications if applicable",
      "Monitor blood glucose periodically",
    ],
  }
}

const predictHeartDisease = (input) => {
  const age = safeNumber(input.age, 0)
  const cholesterol = safeNumber(input.cholesterol, 0)
  const systolic = safeNumber(input.bloodPressureSystolic, 0)
  const diastolic = safeNumber(input.bloodPressureDiastolic, 0)
  let score = 0
  const features = {}

  if (age > 55) score += 15
  else if (age > 45) score += 8
  features.age = age

  if (cholesterol > 240) score += 15
  else if (cholesterol > 200) score += 8
  features.cholesterol = cholesterol

  if (systolic > 140) score += 15
  else if (systolic > 130) score += 8
  features.bloodPressure = `${systolic}/${diastolic}`

  if (input.lifestyle?.smoking === "current") score += 20
  else if (input.lifestyle?.smoking === "former") score += 8
  features.smoking = input.lifestyle?.smoking || null

  if (input.lifestyle?.stress === "high") score += 10
  if (input.lifestyle?.exercise === "sedentary") score += 10
  features.stress = input.lifestyle?.stress || null

  if (input.familyHistory?.heartDisease) score += 15
  features.familyHistory = !!input.familyHistory?.heartDisease

  const riskScore = normalizeScore(score)
  const probability = clamp(riskScore / 100, 0, 1)
  const riskLevel = mapRiskLevel(riskScore)

  return {
    riskScore,
    riskLevel,
    probability,
    modelUsed: "heart-rule-v1",
    featureImportance: features,
    recommendations: generateHeartRecommendations(riskScore),
    warnings: riskScore >= 70 ? ["Severe risk — seek immediate medical evaluation"] : [],
    testRecommendations: ["ECG", "Lipid Panel", "Echocardiogram (if recommended)"],
    nextSteps: ["Consult a cardiologist", "Adopt heart-healthy lifestyle changes"],
  }
}

const predictKidneyDisease = (input) => {
  const age = safeNumber(input.age, 0)
  const systolic = safeNumber(input.bloodPressureSystolic, 0)
  let score = 0
  const features = {}

  if (age > 60) score += 12
  else if (age > 45) score += 6
  features.age = age

  if (input.familyHistory?.diabetes) score += 20
  if (input.familyHistory?.hypertension) score += 15
  features.familyHistory = {
    diabetes: !!input.familyHistory?.diabetes,
    hypertension: !!input.familyHistory?.hypertension,
  }

  if (systolic > 140) score += 18
  else if (systolic > 130) score += 10
  features.bloodPressure = `${systolic}/${safeNumber(input.bloodPressureDiastolic, 0)}`

  const bmi = computeBmi(input.weight, input.height)
  if (bmi !== null && bmi > 30) score += 15
  features.bmi = bmi

  if (input.lifestyle?.exercise === "sedentary") score += 8
  if (input.lifestyle?.diet === "poor") score += 7

  const riskScore = normalizeScore(score)
  const probability = clamp(riskScore / 100, 0, 1)
  const riskLevel = riskScore < 30 ? "low" : riskScore < 50 ? "moderate" : riskScore < 75 ? "high" : "critical"

  return {
    riskScore,
    riskLevel,
    probability,
    modelUsed: "kidney-rule-v1",
    featureImportance: features,
    recommendations: generateKidneyRecommendations(riskScore),
    warnings: riskScore >= 70 ? ["High kidney risk — get kidney function tests"] : [],
    testRecommendations: ["Creatinine", "BUN", "Urinalysis", "GFR"],
    nextSteps: ["Control blood pressure", "Consult a nephrologist if recommended"],
  }
}

const predictCancer = (input) => {
  const age = safeNumber(input.age, 0)
  let score = 0
  const features = {}

  if (age > 60) score += 10
  else if (age > 45) score += 5
  features.age = age

  if (input.lifestyle?.smoking === "current") score += 25
  else if (input.lifestyle?.smoking === "former") score += 10
  features.smoking = input.lifestyle?.smoking || null

  if (input.lifestyle?.alcohol === "regular") score += 15
  else if (input.lifestyle?.alcohol === "occasional") score += 5
  features.alcohol = input.lifestyle?.alcohol || null

  if (input.familyHistory?.cancer) score += 20
  features.familyHistory = !!input.familyHistory?.cancer

  const bmi = computeBmi(input.weight, input.height)
  if (bmi !== null && bmi > 30) score += 10
  features.bmi = bmi

  if (input.lifestyle?.exercise === "sedentary") score += 10
  features.exercise = input.lifestyle?.exercise || null

  const riskScore = normalizeScore(score)
  const probability = clamp(riskScore / 100, 0, 1)
  const riskLevel = riskScore < 25 ? "low" : riskScore < 50 ? "moderate" : riskScore < 75 ? "high" : "critical"

  return {
    riskScore,
    riskLevel,
    probability,
    modelUsed: "cancer-rule-v1",
    featureImportance: features,
    recommendations: generateCancerRecommendations(riskScore),
    warnings: riskScore >= 70 ? ["Consider specialist evaluation and screening"] : [],
    testRecommendations: ["Age/sex-appropriate screening", "Imaging as advised"],
    nextSteps: ["Talk to your doctor about screening options"],
  }
}

const predictPiles = (input) => {
  const age = safeNumber(input.age, 0)
  let score = 0
  const features = {}

  if (age > 50) score += 10
  features.age = age

  const bmi = computeBmi(input.weight, input.height)
  if (bmi !== null && bmi > 25) score += 8
  features.bmi = bmi

  if (input.lifestyle?.diet === "poor") score += 15
  if (input.lifestyle?.exercise === "sedentary") score += 12
  if (input.lifestyle?.stress === "high") score += 8
  features.lifestyle = {
    diet: input.lifestyle?.diet || null,
    exercise: input.lifestyle?.exercise || null,
    stress: input.lifestyle?.stress || null,
  }

  if (input.familyHistory?.digestion) score += 15
  features.familyHistory = !!input.familyHistory?.digestion

  const riskScore = normalizeScore(score)
  const probability = clamp(riskScore / 100, 0, 1)
  const riskLevel = riskScore < 25 ? "low" : riskScore < 50 ? "moderate" : riskScore < 75 ? "high" : "critical"

  return {
    riskScore,
    riskLevel,
    probability,
    modelUsed: "piles-rule-v1",
    featureImportance: features,
    recommendations: generatePilesRecommendations(riskScore),
    warnings: riskScore >= 70 ? ["See a specialist if severe symptoms"] : [],
    testRecommendations: ["Stool test", "Colonoscopy if indicated"],
    nextSteps: ["Increase fiber, hydrate, consider medical consult"],
  }
}

// Main exported function — kept async for future extensibility (DB calls, logging)
const predictDisease = async (diseaseType, inputData = {}) => {
  switch ((diseaseType || "").toLowerCase()) {
    case "diabetes":
      return predictDiabetes(inputData)
    case "heart":
    case "heart-disease":
      return predictHeartDisease(inputData)
    case "kidney":
      return predictKidneyDisease(inputData)
    case "cancer":
      return predictCancer(inputData)
    case "piles":
    case "hemorrhoids":
      return predictPiles(inputData)
    default:
      throw new Error("Unknown or unsupported disease type")
  }
}

module.exports = { predictDisease }
