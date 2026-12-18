const router = require('express').Router();
const mongoose = require('mongoose');
const Job = require('../models/Job');
const Application = require('../models/Application');
const { auth, wrap } = require('../middleware/auth');
const pick = b => Object.fromEntries(
  ['title', 'company', 'location', 'type', 'salary', 'description', 'status']
    .filter(k => b[k] !== undefined).map(k => [k, b[k]]));
const rx = s => mongoose.trusted({ $regex: String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' });

router.get('/', wrap(async (req, res) => {
  const { q, location, type } = req.query;
  const f = { status: 'open' };
  if (q) f.$or = [{ title: rx(q) }, { company: rx(q) }, { description: rx(q) }];
  if (location) f.location = rx(location);
  if (type) f.type = String(type);
  const page = Math.max(parseInt(req.query.page) || 1, 1), limit = 9;
  const [jobs, total] = await Promise.all([
    Job.find(f).sort('-createdAt').skip((page - 1) * limit).limit(limit),
    Job.countDocuments(f),
  ]);
  res.json({ jobs, page, pages: Math.ceil(total / limit) || 1 });
}));
router.get('/mine', auth('recruiter'), wrap(async (req, res) =>
  res.json(await Job.find({ postedBy: req.user._id }).sort('-createdAt'))));
router.get('/:id', wrap(async (req, res) => {
  const job = await Job.findById(req.params.id);
  job ? res.json(job) : res.status(404).json({ message: 'Job not found' });
}));
router.post('/', auth('recruiter'), wrap(async (req, res) =>
  res.status(201).json(await Job.create({ ...pick(req.body), postedBy: req.user._id }))));
router.put('/:id', auth('recruiter'), wrap(async (req, res) => {
  const job = await Job.findOne({ _id: req.params.id, postedBy: req.user._id });
  if (!job) return res.status(404).json({ message: 'Job not found' });
  res.json(await job.set(pick(req.body)).save());
}));
router.delete('/:id', auth('recruiter'), wrap(async (req, res) => {
  const job = await Job.findOneAndDelete({ _id: req.params.id, postedBy: req.user._id });
  if (!job) return res.status(404).json({ message: 'Job not found' });
  await Application.deleteMany({ job: job._id });
  res.json({ message: 'Deleted' });
}));
module.exports = router;
