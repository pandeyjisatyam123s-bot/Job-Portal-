const { z } = require('zod');
const text = z.string().trim().min(1, 'This field is required');

exports.register = z.object({
  name: text.max(100),
  email: z.string().trim().email('Enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters').max(72),
  role: z.enum(['seeker', 'recruiter']),
});
exports.login = z.object({
  email: z.string().trim().email('Enter a valid email'),
  password: z.string().min(1, 'Password is required'),
});
const job = z.object({
  title: text.max(150),
  company: text.max(150),
  location: text.max(150),
  type: z.enum(['Full-time', 'Part-time', 'Internship', 'Contract', 'Remote']),
  salary: z.string().trim().max(100),
  description: text.max(20000),
  status: z.enum(['open', 'closed']),
});
exports.createJob = job.partial({ type: true, salary: true, status: true });
exports.updateJob = job.partial();
exports.apply = z.object({
  resumeUrl: z.string().url('Enter a valid URL').regex(/^https?:\/\//i, 'Link must start with http or https'),
  coverLetter: z.string().max(5000).optional(),
});
exports.status = z.object({
  status: z.enum(['Applied', 'Shortlisted', 'Rejected', 'Hired']),
});
const email = z.string().trim().email('Enter a valid email');
const otp = z.string().regex(/^\d{6}$/, 'OTP must be 6 digits');
exports.emailOnly = z.object({ email });
exports.verifyEmail = z.object({ email, otp });
exports.reset = z.object({ email, otp, password: z.string().min(6, 'Password must be at least 6 characters').max(72) });
