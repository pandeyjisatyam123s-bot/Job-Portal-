const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { auth, wrap } = require('../middleware/auth');
const session = u => ({
  token: jwt.sign({ id: u._id }, process.env.JWT_SECRET, { expiresIn: '7d' }),
  user: { id: u._id, name: u.name, email: u.email, role: u.role },
});
router.post('/register', wrap(async (req, res) => {
  const { name, email, password, role } = req.body;
  if (typeof password !== 'string' || password.length < 6)
    return res.status(400).json({ message: 'Password must be at least 6 characters' });
  const user = await User.create({ name, email, role, password: await bcrypt.hash(password, 10) });
  res.status(201).json(session(user));
}));
router.post('/login', wrap(async (req, res) => {
  const { email, password } = req.body;
  if (typeof email !== 'string' || typeof password !== 'string')
    return res.status(400).json({ message: 'Email and password are required' });
  const user = await User.findOne({ email: email.toLowerCase().trim() }).select('+password');
  if (!user || !(await bcrypt.compare(password, user.password)))
    return res.status(401).json({ message: 'Invalid email or password' });
  res.json(session(user));
}));
router.get('/me', auth(), (req, res) =>
  res.json({ id: req.user._id, name: req.user.name, email: req.user.email, role: req.user.role }));
module.exports = router;
