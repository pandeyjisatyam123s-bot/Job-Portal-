const service = require('../services/authService');
const run = (fn, status = 200) => async (req, res) => res.status(status).json(await service[fn](req.body));
exports.register = run('register', 201);
exports.login = run('login');
exports.verifyEmail = run('verifyEmail');
exports.resend = run('resend');
exports.forgot = run('forgot');
exports.reset = run('reset');
exports.me = async (req, res) => res.json(service.publicUser(req.user));
