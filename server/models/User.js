const mongoose = require("mongoose")
const bcrypt = require("bcryptjs")

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: true,
  },
  phone: String,
  dateOfBirth: Date,
  gender: {
    type: String,
    enum: ["male", "female", "other"],
  },
  height: Number, // in cm
  weight: Number, // in kg
  bloodType: String,
  medicalHistory: [String],
  medications: [String],
  allergies: [String],
  lifestyle: {
    smoking: { type: String, enum: ["never", "former", "current"], default: "never" },
    alcohol: { type: String, enum: ["never", "occasional", "regular"], default: "never" },
    exercise: { type: String, enum: ["sedentary", "light", "moderate", "vigorous"], default: "sedentary" },
    diet: { type: String, enum: ["poor", "average", "good", "excellent"], default: "average" },
    sleep: Number, // hours per night
    stress: { type: String, enum: ["low", "moderate", "high"], default: "moderate" },
  },
  familyHistory: {
    diabetes: Boolean,
    heartDisease: Boolean,
    cancer: Boolean,
    kidneyDisease: Boolean,
    hypertension: Boolean,
  },
  vitals: {
    bloodPressureSystolic: Number,
    bloodPressureDiastolic: Number,
    heartRate: Number,
    temperature: Number,
    cholesterol: Number,
    glucose: Number,
    createdAt: { type: Date, default: Date.now },
  },
  profileImage: String,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
})

// Hash password before saving
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next()

  try {
    const salt = await bcrypt.genSalt(10)
    this.password = await bcrypt.hash(this.password, salt)
    next()
  } catch (error) {
    next(error)
  }
})

// Method to compare password
userSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password)
}

module.exports = mongoose.model("User", userSchema)
