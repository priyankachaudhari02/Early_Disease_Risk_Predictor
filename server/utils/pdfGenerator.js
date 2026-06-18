const PDFDocument = require("pdfkit")
const fs = require("fs")

const generatePDFReport = async (data) => {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument()
      const chunks = []

      doc.on("data", (chunk) => chunks.push(chunk))
      doc.on("end", () => resolve(Buffer.concat(chunks)))

      // Title
      doc.fontSize(20).text("EDRPAC - Health Risk Assessment Report", 100, 50)
      doc.fontSize(10).text(`Generated on: ${new Date().toLocaleDateString()}`)

      // User Information
      doc.fontSize(14).text("Patient Information", 100, 100)
      doc.fontSize(10)
      doc.text(`Name: ${data.user.name}`)
      doc.text(`Email: ${data.user.email}`)
      doc.text(`Date of Birth: ${data.user.dateOfBirth ? new Date(data.user.dateOfBirth).toLocaleDateString() : "N/A"}`)
      doc.text(`Gender: ${data.user.gender || "N/A"}`)

      // Prediction Results
      doc.fontSize(14).text("Disease Risk Assessment Results", 100, 200)
      doc.fontSize(10)
      doc.text(`Disease Type: ${data.prediction.diseaseType.toUpperCase()}`)
      doc.text(`Risk Score: ${data.prediction.riskScore}/100`)
      doc.text(`Risk Level: ${data.prediction.riskLevel.toUpperCase()}`)
      doc.text(`Probability: ${(data.prediction.probability * 100).toFixed(1)}%`)

      // Recommendations
      doc.fontSize(12).text("Recommendations", 100, 300)
      doc.fontSize(10)
      if (data.prediction.recommendations && data.prediction.recommendations.length > 0) {
        data.prediction.recommendations.forEach((rec, idx) => {
          doc.text(`${idx + 1}. ${rec}`)
        })
      }

      // Tests
      doc.fontSize(12).text("Recommended Tests", 100, 400)
      doc.fontSize(10)
      if (data.prediction.testRecommendations && data.prediction.testRecommendations.length > 0) {
        data.prediction.testRecommendations.forEach((test, idx) => {
          doc.text(`${idx + 1}. ${test}`)
        })
      }

      // Next Steps
      doc.fontSize(12).text("Next Steps", 100, 500)
      doc.fontSize(10)
      if (data.prediction.nextSteps && data.prediction.nextSteps.length > 0) {
        data.prediction.nextSteps.forEach((step, idx) => {
          doc.text(`${idx + 1}. ${step}`)
        })
      }

      // Footer
      doc
        .fontSize(8)
        .text(
          "This report is for informational purposes only and should not replace professional medical advice.",
          50,
          750,
        )
      doc.text("Always consult with a healthcare professional for proper diagnosis and treatment.", 50, 765)

      doc.end()
    } catch (error) {
      reject(error)
    }
  })
}

module.exports = { generatePDFReport }
