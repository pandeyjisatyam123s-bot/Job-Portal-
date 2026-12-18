const Job = require('../models/Job');
const Application = require('../models/Application');
const AppError = require('../utils/AppError');

exports.mine = userId =>
  Application.find({ applicant: userId }).populate('job').sort('-createdAt');
exports.forJob = async (jobId, userId) => {
  const job = await Job.findOne({ _id: jobId, postedBy: userId });
  if (!job) throw new AppError(404, 'Job not found');
  return Application.find({ job: job._id }).populate('applicant', 'name email').sort('-createdAt');
};
exports.apply = async (jobId, userId, data) => {
  const job = await Job.findOne({ _id: jobId, status: 'open' });
  if (!job) throw new AppError(404, 'Job not found or closed');
  try {
    return await Application.create({ ...data, job: job._id, applicant: userId });
  } catch (e) {
    if (e.code === 11000) throw new AppError(409, 'You have already applied for this job');
    throw e;
  }
};
exports.setStatus = async (id, status, userId) => {
  const a = await Application.findById(id).populate('job');
  if (!a || !a.job || !a.job.postedBy.equals(userId)) throw new AppError(404, 'Application not found');
  a.status = status;
  await a.save();
  return { status: a.status };
};
