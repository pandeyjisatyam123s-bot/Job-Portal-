require('dotenv').config();
const mongoose = require('mongoose');

process.on('uncaughtException', e => { console.error('CRASH:', e.stack || e); process.exit(1); });
process.on('unhandledRejection', e => { console.error('CRASH:', e && e.stack || e); process.exit(1); });

const uri = process.env.MONGO_URI || '';
console.log('Env check -> MONGO_URI:', uri ? 'set' : 'MISSING', '| JWT_SECRET:', process.env.JWT_SECRET ? 'set' : 'MISSING');
if (!uri || !process.env.JWT_SECRET) {
  console.error('Missing MONGO_URI or JWT_SECRET. Add them in Render > Environment.');
  process.exit(1);
}
const at = uri.lastIndexOf('@');
console.log('Mongo URI starts with:', uri.slice(0, uri.indexOf('://') + 3) || '(no mongodb:// prefix!)');
console.log('Mongo host:', at < 0 ? '(no @ found: username/password missing?)' : uri.slice(at + 1).split(/[/?]/)[0]);
if (/127\.0\.0\.1|localhost/.test(uri)) console.error('MONGO_URI points to localhost. Use the Atlas string.');

mongoose.set('sanitizeFilter', true);
const app = require('./app');
mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 }).then(() => {
  const port = process.env.PORT || 5000;
  app.listen(port, '0.0.0.0', () => console.log(`API running on port ${port}`));
}).catch(e => {
  console.error('MongoDB connection failed:', e.name, '-', e.message);
  process.exit(1);
});
