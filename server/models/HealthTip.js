const mongoose = require("mongoose");

// Prevent OverwriteModelError in dev (hot reload)
mongoose.models = mongoose.models || {};

const healthTipSchema = new mongoose.Schema(
  {
    diseaseType: {
      type: String,
      enum: ["diabetes", "cancer", "kidney", "piles", "heart", "general"],
      required: true,
      trim: true,
      index: true,
    },

    category: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
    },

    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
    },

    description: {
      type: String,
      required: true,
      trim: true,
      minlength: 10,
    },

    icon: {
      type: String,
      trim: true,
      default: "",
    },

    priority: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
  },
  { timestamps: true }
);

// Index for faster search of disease + priority
healthTipSchema.index({ diseaseType: 1, priority: -1 });

module.exports = mongoose.models.HealthTip || mongoose.model("HealthTip", healthTipSchema);
