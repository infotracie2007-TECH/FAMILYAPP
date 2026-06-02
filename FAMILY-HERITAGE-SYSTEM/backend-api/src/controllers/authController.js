const authService = require('../services/authService');
const { generateToken } = require('../utils/tokenGenerator');
const userRepository = require('../repositories/userRepository');

async function sendOtp(req, res, next) {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ error: 'email is required' });
    const result = await authService.sendOtp(email);
    return res.json({ success: true, result });
  } catch (err) {
    next(err);
  }
}

async function verifyOtp(req, res, next) {
  try {
    const { email, code } = req.body;
    if (!email || !code) return res.status(400).json({ error: 'email and code are required' });

    const result = authService.verifyOtp(email, code);
    if (!result.verified) {
      return res.status(400).json({ verified: false, reason: result.reason });
    }

    const user = await userRepository.findOrCreateByEmail(email);
    const userPayload = { id: user.id, email: user.email };
    const token = generateToken(userPayload);
    return res.json({ verified: true, token, user });
  } catch (err) {
    console.error('User persistence error', err);
    return next(err);
  }
}

module.exports = { sendOtp, verifyOtp };
