exports.sendOtp = async (to, otp, purpose) => {
  const { EMAIL_USER, EMAIL_PASS } = process.env;
  if (!EMAIL_USER || !EMAIL_PASS) {
    if (process.env.NODE_ENV === 'production') throw new Error('Email is not configured');
    console.log(`\n[DEV] OTP for ${to} (${purpose}): ${otp}\n`);
    return;
  }
  const transport = require('nodemailer').createTransport({
    service: 'gmail', auth: { user: EMAIL_USER, pass: EMAIL_PASS.replace(/\s/g, '') },
  });
  await transport.sendMail({
    from: `"Job Portal" <${EMAIL_USER}>`, to,
    subject: purpose === 'reset' ? 'Reset your password' : 'Verify your email',
    text: `Your OTP is ${otp}. It expires in 10 minutes. If you did not request this, ignore this email.`,
  });
};
