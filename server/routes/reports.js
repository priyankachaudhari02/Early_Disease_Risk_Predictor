const express = require("express")
const Report = require("../models/Report")
const Prediction = require("../models/Prediction")
const User = require("../models/User")
const { auth } = require("../middleware/auth")
const { generatePDFReport } = require("../utils/pdfGenerator")

const router = express.Router()

// GET all reports for the authenticated user
router.get("/", auth, async (req, res) => {
  try {
    const reports = await Report.find({ userId: req.userId })
      .sort({ createdAt: -1 })
      .limit(50)

    res.json(reports)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

// POST generate report for a prediction
router.post("/:predictionId", auth, async (req, res) => {
  try {
    const prediction = await Prediction.findById(req.params.predictionId)
    if (!prediction) {
      return res.status(404).json({ message: "Prediction not found" })
    }

    if (prediction.userId.toString() !== req.userId.toString()) {
      return res.status(403).json({ message: "Unauthorized" })
    }

    const user = await User.findById(req.userId)
    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }

    // Generate PDF
    const pdfData = await generatePDFReport({ user, prediction })

    const report = new Report({
      userId: req.userId,
      predictionId: req.params.predictionId,
      title: `${prediction.diseaseType} Risk Assessment Report`,
      diseaseType: prediction.diseaseType,
      pdfData,
      fileSize: pdfData.length,
      status: "generated",
    })

    await report.save()

    // Link report to prediction
    prediction.reportId = report._id
    await prediction.save()

    res.status(201).json({ message: "Report generated", report })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

// GET download report PDF
router.get("/:reportId/download", auth, async (req, res) => {
  try {
    const report = await Report.findById(req.params.reportId)
    if (!report) {
      return res.status(404).json({ message: "Report not found" })
    }

    if (report.userId.toString() !== req.userId.toString()) {
      return res.status(403).json({ message: "Unauthorized" })
    }

    res.contentType("application/pdf")
    res.set("Content-Disposition", `attachment; filename="report-${report._id}.pdf"`)
    res.send(report.pdfData)

    // Update download status asynchronously
    report.isDownloaded = true
    report.downloadedAt = Date.now()
    await report.save()
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Server error", error: error.message })
  }
})

module.exports = router
