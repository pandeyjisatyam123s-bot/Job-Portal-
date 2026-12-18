const crypto = require('crypto');
const mongoose = require('mongoose');
const User = require('../models/User');
const AppError = require('../utils/AppError');
const mail = require('../utils/mail');

const hash = otp => crypto.createHmac('sha256', process.env.JWT_SECRET).update(otp).digest('hex');

exports.send = async (user, purpose) => {
  const otp = String(crypto.randomInt(100000, 1000000));
  await User.updateOne({ _id: user._id }, {
    otpHash: hash(otp), otpPurpose: purpose, otpAttempts: 0,
    otpExpires: new Date(Date.now() + 10 * 60 * 1000),
  });
  try { await mail.sendOtp(user.email, otp, purpose); }
  catch (e) {
    console.error('Email failed:', e.message);
    throw new AppError(503, 'Could not send the email. Please try again later');
  }
};

// Counts the attempt first (atomically), then compares. Max 5 tries per OTP.
exports.check = async (email, otp, purpose) => {
  const user = await User.findOneAndUpdate(
    { email: email.toLowerCase(), otpPurpose: purpose,
      otpExpires: mongoose.trusted({ $gt: new Date() }), otpAttempts: mongoose.trusted({ $lt: 5 }) },
    { $inc: { otpAttempts: 1 } }, { new: true }
  ).select('+otpHash');
  if (!user || !user.otpHash || user.otpHash !== hash(otp)) throw new AppError(400, 'Invalid or expired OTP');
  return user;
};
