const { Schema, model } = require('mongoose');
module.exports = model('Job', new Schema({
  title: { type: String, required: true, trim: true },
  company: { type: String, required: true, trim: true },
  location: { type: String, required: true, trim: true },
  type: { type: String, enum: ['Full-time', 'Part-time', 'Internship', 'Contract', 'Remote'], default: 'Full-time' },
  salary: { type: String, trim: true },
  description: { type: String, required: true },
  status: { type: String, enum: ['open', 'closed'], default: 'open' },
  postedBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true }));
