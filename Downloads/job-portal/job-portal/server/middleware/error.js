exports.notFound = (req, res) => res.status(404).json({ message: 'Route not found' });
exports.errorHandler = (err, req, res, next) => {
  if (err.code === 11000) return res.status(409).json({ message: 'This record already exists' });
  if (err.name === 'CastError') return res.status(400).json({ message: 'Invalid ID or value' });
  if (err.name === 'ValidationError') return res.status(400).json({ message: err.message });
  if (err.type === 'entity.parse.failed') return res.status(400).json({ message: 'Invalid JSON' });
  if (err.type === 'entity.too.large') return res.status(413).json({ message: 'Request is too large' });
  if (err.statusCode) return res.status(err.statusCode).json({ message: err.message, code: err.code });
  console.error(err);
  res.status(500).json({ message: 'Server error' });
};
