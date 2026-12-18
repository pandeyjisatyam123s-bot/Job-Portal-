const service = require('../services/applicationService');
exports.mine = async (req, res) => res.json(await service.mine(req.user._id));
exports.forJob = async (req, res) => res.json(await service.forJob(req.params.jobId, req.user._id));
exports.apply = async (req, res) => res.status(201).json(await service.apply(req.params.jobId, req.user._id, req.body));
exports.setStatus = async (req, res) => res.json(await service.setStatus(req.params.id, req.body.status, req.user._id));
