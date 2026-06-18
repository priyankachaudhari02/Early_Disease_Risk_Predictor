const express = require("express")
const HealthTip = require("../models/HealthTip")
const { auth } = require("../middleware/auth")

const router = express.Router()

// Get health tips by disease type
router.get("/tips/:diseaseType", async (req, res) => {
  try {
    const tips = await HealthTip.find({
      $or: [{ diseaseType: req.params.diseaseType }, { diseaseType: "general" }],
    }).sort({ priority: -1 })

    res.json(tips)
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

// BMI calculation endpoint
router.post("/calculate-bmi", (req, res) => {
  try {
    const { height, weight } = req.body

    if (!height || !weight) {
      return res.status(400).json({ message: "Height and weight required" })
    }

    const heightInMeters = height / 100
    const bmi = weight / (heightInMeters * heightInMeters)

    let category = "normal"
    if (bmi < 18.5) category = "underweight"
    else if (bmi < 25) category = "normal"
    else if (bmi < 30) category = "overweight"
    else category = "obese"

    res.json({
      bmi: bmi.toFixed(1),
      category,
      weight,
      height,
    })
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

module.exports = router
