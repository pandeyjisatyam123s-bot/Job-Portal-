const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const AppError = require('../utils/AppError');

const publicUser = u => ({ id: u._id, name: u.name, email: u.email, role: u.role });
const session = u => ({
  token: jwt.sign({ id: u._id }, process.env.JWT_SECRET, { expiresIn: '7d' }),
  user: publicUser(u),
});
exports.publicUser = publicUser;
exports.register = async ({ name, email, password, role }) =>
  session(await User.create({ name, email, role, password: await bcrypt.hash(password, 10) }));
exports.login = async ({ email, password }) => {
  const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
  if (!user || !(await bcrypt.compare(password, user.password)))
    throw new AppError(401, 'Invalid email or password');
  return session(user);
};
