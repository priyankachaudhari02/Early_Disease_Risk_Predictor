const mongoose = require("mongoose");

// Prevent OverwriteModelError
mongoose.models = mongoose.models || {};

const predictionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    diseaseType: {
      type: String,
      enum: ["diabetes", "cancer", "kidney", "piles", "heart"],
      required: true,
      index: true,
    },

    inputData: {
      age: { type: Number, min: 0, max: 120 },
      gender: { type: String, enum: ["male", "female", "other"], trim: true },
      bmi: Number,
      bloodPressureSystolic: Number,
      bloodPressureDiastolic: Number,
      glucose: Number,
      cholesterol: Number,
      heartRate: Number,
      symptoms: [{ type: String, trim: true }],
      familyHistory: { type: Object, default: {} },
      lifestyle: { type: Object, default: {} },
    },

    riskScore: {
      type: Number,
      min: 0,
      max: 100,
    },

    riskLevel: {
      type: String,
      enum: ["low", "moderate", "high", "critical"],
    },

    probability: {
      type: Number,
      min: 0,
      max: 1,
    },

    modelUsed: {
      type: String,
      trim: true,
    },

    featureImportance: {
      type: Object,
      default: {},
    },

    recommendations: [{ type: String, trim: true }],

    warnings: [{ type: String, trim: true }],

    testRecommendations: [{ type: String, trim: true }],

    nextSteps: [{ type: String, trim: true }],

    reportId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Report",
      default: null,
    },
  },
  { timestamps: true }
);

// Index to speed up queries
predictionSchema.index({ userId: 1, diseaseType: 1 });

module.exports =
  mongoose.models.Prediction || mongoose.model("Prediction", predictionSchema);
