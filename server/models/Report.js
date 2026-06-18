const mongoose = require("mongoose");

// Prevent OverwriteModelError
mongoose.models = mongoose.models || {};

const reportSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    predictionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Prediction",
      required: true,
      index: true,
    },

    title: {
      type: String,
      trim: true,
    },

    reportDate: {
      type: Date,
      default: Date.now,
    },

    diseaseType: {
      type: String,
      trim: true,
      enum: ["diabetes", "cancer", "kidney", "piles", "heart", "general"],
    },

    summary: {
      type: String,
      trim: true,
    },

    pdfPath: {
      type: String,
      trim: true,
    },

    // If stored in DB (Not recommended but supported)
    pdfData: {
      type: Buffer,
      default: null,
    },

    fileSize: Number,

    isDownloaded: {
      type: Boolean,
      default: false,
    },

    downloadedAt: {
      type: Date,
      default: null,
    },

    // List of emails
    sharedWith: [
      {
        type: String,
        trim: true,
        match: /.+\@.+\..+/,
      },
    ],

    status: {
      type: String,
      enum: ["generated", "failed", "processing"],
      default: "processing",
    },
  },
  { timestamps: true }
);

// Compound index for fast report fetch
reportSchema.index({ userId: 1, predictionId: 1 });

module.exports =
  mongoose.models.Report || mongoose.model("Report", reportSchema);
