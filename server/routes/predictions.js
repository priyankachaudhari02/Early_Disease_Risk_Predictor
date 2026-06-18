const express = require("express")
const Prediction = require("../models/Prediction")
const { auth } = require("../middleware/auth")
const { predictDisease } = require("../ml/predictor")

const router = express.Router()

// Get all predictions for user
router.get("/", auth, async (req, res) => {
  try {
    const predictions = await Prediction.find({ userId: req.userId }).sort({ createdAt: -1 }).limit(50)
    res.json(predictions)
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

// Get prediction by ID
router.get("/:id", auth, async (req, res) => {
  try {
    const prediction = await Prediction.findById(req.params.id)
    if (!prediction) {
      return res.status(404).json({ message: "Prediction not found" })
    }
    if (prediction.userId.toString() !== req.userId) {
      return res.status(403).json({ message: "Unauthorized" })
    }
    res.json(prediction)
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

// Create prediction
router.post("/", auth, async (req, res) => {
  try {
    const { diseaseType, inputData } = req.body

    if (!diseaseType || !inputData) {
      return res.status(400).json({ message: "Missing required fields" })
    }

    // Call ML predictor
    const prediction = await predictDisease(diseaseType, inputData)

    const newPrediction = new Prediction({
      userId: req.userId,
      diseaseType,
      inputData,
      riskScore: prediction.riskScore,
      riskLevel: prediction.riskLevel,
      probability: prediction.probability,
      modelUsed: prediction.modelUsed,
      featureImportance: prediction.featureImportance,
      recommendations: prediction.recommendations,
      warnings: prediction.warnings,
      testRecommendations: prediction.testRecommendations,
      nextSteps: prediction.nextSteps,
    })

    await newPrediction.save()
    res.status(201).json(newPrediction)
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

// Delete prediction
router.delete("/:id", auth, async (req, res) => {
  try {
    const prediction = await Prediction.findById(req.params.id)
    if (!prediction) {
      return res.status(404).json({ message: "Prediction not found" })
    }
    if (prediction.userId.toString() !== req.userId) {
      return res.status(403).json({ message: "Unauthorized" })
    }

    await Prediction.findByIdAndDelete(req.params.id)
    res.json({ message: "Prediction deleted" })
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

module.exports = router
