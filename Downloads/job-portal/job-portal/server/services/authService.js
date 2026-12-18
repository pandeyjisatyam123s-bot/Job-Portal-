const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const AppError = require('../utils/AppError');
const otpService = require('./otpService');

const publicUser = u => ({ id: u._id, name: u.name, email: u.email, role: u.role });
const session = u => ({
  token: jwt.sign({ id: u._id, v: u.tokenVersion || 0 }, process.env.JWT_SECRET, { expiresIn: '7d' }),
  user: publicUser(u),
});
const clearOtp = { otpHash: null, otpPurpose: null, otpExpires: null };
exports.publicUser = publicUser;

exports.register = async ({ name, email, password, role }) => {
  const user = await User.create({ name, email, role, isVerified: false, password: await bcrypt.hash(password, 10) });
  try { await otpService.send(user, 'verify'); }
  catch (e) { await User.deleteOne({ _id: user._id }); throw e; }
  return { message: 'OTP sent', email: user.email };
};
exports.login = async ({ email, password }) => {
  const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
  if (!user || !(await bcrypt.compare(password, user.password)))
    throw new AppError(401, 'Invalid email or password');
  if (user.isVerified === false) {
    await otpService.send(user, 'verify');
    const e = new AppError(403, 'Please verify your email. We sent you a new OTP');
    e.code = 'NOT_VERIFIED';
    throw e;
  }
  return session(user);
};
exports.verifyEmail = async ({ email, otp }) => {
  const user = await otpService.check(email, otp, 'verify');
  await User.updateOne({ _id: user._id }, { ...clearOtp, isVerified: true });
  return session(user);
};
exports.resend = async ({ email }) => {
  const user = await User.findOne({ email: email.toLowerCase() });
  if (user && user.isVerified === false) await otpService.send(user, 'verify');
  return { message: 'If the account needs verification, an OTP has been sent' };
};
exports.forgot = async ({ email }) => {
  const user = await User.findOne({ email: email.toLowerCase() });
  if (user) await otpService.send(user, 'reset').catch(() => {});
  return { message: 'If this email is registered, an OTP has been sent' };
};
exports.reset = async ({ email, otp, password }) => {
  const user = await otpService.check(email, otp, 'reset');
  await User.updateOne({ _id: user._id }, {
    ...clearOtp, isVerified: true, password: await bcrypt.hash(password, 10),
    $inc: { tokenVersion: 1 },
  });
  return { message: 'Password changed. Please log in' };
};
