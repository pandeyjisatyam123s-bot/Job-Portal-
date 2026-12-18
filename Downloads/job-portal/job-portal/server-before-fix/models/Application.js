const { Schema, model } = require('mongoose');
const s = new Schema({
  job: { type: Schema.Types.ObjectId, ref: 'Job', required: true },
  applicant: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  resumeUrl: { type: String, required: true, match: /^https?:\/\/\S+$/i },
  coverLetter: { type: String, maxlength: 5000 },
  status: { type: String, enum: ['Applied', 'Shortlisted', 'Rejected', 'Hired'], default: 'Applied' },
}, { timestamps: true });
s.index({ job: 1, applicant: 1 }, { unique: true });
module.exports = model('Application', s);
