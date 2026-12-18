require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Job = require('./models/Job');

const jobs = [
  ['MERN Stack Developer', 'TechNova', 'Bangalore', 'Full-time', '₹6-10 LPA'],
  ['React Developer', 'PixelSoft', 'Pune', 'Remote', '₹5-8 LPA'],
  ['Node.js Intern', 'CodeCraft', 'Noida', 'Internship', '₹15,000/month'],
  ['UI/UX Designer', 'DesignHub', 'Mumbai', 'Contract', '₹4-7 LPA'],
  ['Data Analyst', 'DataWorks', 'Hyderabad', 'Full-time', '₹5-9 LPA'],
];

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  let user = await User.findOne({ email: 'demo@jobportal.com' });
  if (!user) user = await User.create({
    name: 'Demo Recruiter', email: 'demo@jobportal.com',
    role: 'recruiter', password: await bcrypt.hash('demo123', 10),
  });
  for (const [title, company, location, type, salary] of jobs) {
    if (await Job.exists({ title, company, postedBy: user._id })) continue;
    await Job.create({ title, company, location, type, salary,
      description: `${company} is hiring a ${title} in ${location}. This is a sample job.`,
      postedBy: user._id });
  }
  console.log('Sample jobs added');
  await mongoose.disconnect();
})().catch(e => { console.error(e); process.exit(1); });