const service = require('../services/jobService');
exports.list = async (req, res) => res.json(await service.list(req.query));
exports.mine = async (req, res) => res.json(await service.mine(req.user._id));
exports.getOne = async (req, res) => res.json(await service.getById(req.params.id));
exports.create = async (req, res) => res.status(201).json(await service.create(req.body, req.user._id));
exports.update = async (req, res) => res.json(await service.update(req.params.id, req.body, req.user._id));
exports.remove = async (req, res) => {
  await service.remove(req.params.id, req.user._id);
  res.json({ message: 'Deleted' });
};
