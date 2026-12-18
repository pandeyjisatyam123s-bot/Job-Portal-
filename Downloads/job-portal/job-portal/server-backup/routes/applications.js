const router = require('express').Router();
const Job = require('../models/Job');
const Application = require('../models/Application');
const { auth, wrap } = require('../middleware/auth');
router.get('/mine', auth('seeker'), wrap(async (req, res) =>
  res.json(await Application.find({ applicant: req.user._id }).populate('job').sort('-createdAt'))));
router.get('/job/:jobId', auth('recruiter'), wrap(async (req, res) => {
  const job = await Job.findOne({ _id: req.params.jobId, postedBy: req.user._id });
  if (!job) return res.status(404).json({ message: 'Job not found' });
  res.json(await Application.find({ job: job._id }).populate('applicant', 'name email').sort('-createdAt'));
}));
router.post('/:jobId', auth('seeker'), wrap(async (req, res) => {
  const job = await Job.findOne({ _id: req.params.jobId, status: 'open' });
  if (!job) return res.status(404).json({ message: 'Job not found or closed' });
  const { resumeUrl, coverLetter } = req.body;
  res.status(201).json(await Application.create({ job: job._id, applicant: req.user._id, resumeUrl, coverLetter }));
}));
router.patch('/:id', auth('recruiter'), wrap(async (req, res) => {
  const a = await Application.findById(req.params.id).populate('job');
  if (!a || !a.job || !a.job.postedBy.equals(req.user._id))
    return res.status(404).json({ message: 'Application not found' });
  a.status = req.body.status;
  await a.save();
  res.json({ status: a.status });
}));
module.exports = router;
