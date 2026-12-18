const { Schema, model } = require('mongoose');
module.exports = model('User', new Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, select: false },
  role: { type: String, enum: ['seeker', 'recruiter'], required: true },
  isVerified: { type: Boolean, default: true }, // register sets false; older accounts stay usable
  tokenVersion: { type: Number, default: 0 },
  otpHash: { type: String, select: false },
  otpPurpose: String,
  otpExpires: Date,
  otpAttempts: { type: Number, default: 0 },
}, { timestamps: true }));
