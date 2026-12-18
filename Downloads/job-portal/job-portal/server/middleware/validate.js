module.exports = schema => (req, res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    const e = result.error.issues[0];
    return res.status(400).json({ message: `${e.path.join('.') || 'body'}: ${e.message}` });
  }
  req.body = result.data;
  next();
};
