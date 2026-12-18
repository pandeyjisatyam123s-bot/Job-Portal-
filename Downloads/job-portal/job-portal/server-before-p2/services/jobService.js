const mongoose = require('mongoose');
const Job = require('../models/Job');
const Application = require('../models/Application');
const AppError = require('../utils/AppError');
const rx = s => mongoose.trusted({ $regex: String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' });

exports.list = async query => {
  const { q, location, type } = query;
  const f = { status: 'open' };
  if (q) f.$or = [{ title: rx(q) }, { company: rx(q) }, { description: rx(q) }];
  if (location) f.location = rx(location);
  if (type) f.type = String(type);
  const page = Math.max(parseInt(query.page) || 1, 1), limit = 9;
  const [jobs, total] = await Promise.all([
    Job.find(f).sort('-createdAt').skip((page - 1) * limit).limit(limit),
    Job.countDocuments(f),
  ]);
  return { jobs, page, pages: Math.ceil(total / limit) || 1 };
};
exports.mine = userId => Job.find({ postedBy: userId }).sort('-createdAt');
exports.getById = async id => {
  const job = await Job.findById(id);
  if (!job) throw new AppError(404, 'Job not found');
  return job;
};
exports.create = (data, userId) => Job.create({ ...data, postedBy: userId });
exports.update = async (id, data, userId) => {
  const job = await Job.findOne({ _id: id, postedBy: userId });
  if (!job) throw new AppError(404, 'Job not found');
  return job.set(data).save();
};
exports.remove = async (id, userId) => {
  const job = await Job.findOneAndDelete({ _id: id, postedBy: userId });
  if (!job) throw new AppError(404, 'Job not found');
  await Application.deleteMany({ job: job._id });
};
