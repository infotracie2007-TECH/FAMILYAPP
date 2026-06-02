const authService = require('../services/authService');
const { generateToken } = require('../utils/tokenGenerator');
const userRepository = require('../repositories/userRepository');

async function sendOtp(req, res, next) {
  try {
    const { phone } = req.body;
    if (!phone) return res.status(400).json({ error: 'phone is required' });
    const result = await authService.sendOtp(phone);
    return res.json({ success: true, result });
  } catch (err) {
    next(err);
  }
}

async function verifyOtp(req, res, next) {
  try {
    const { phone, code } = req.body;
    if (!phone || !code) return res.status(400).json({ error: 'phone and code are required' });

    const result = authService.verifyOtp(phone, code);
    if (!result.verified) {
      return res.status(400).json({ verified: false, reason: result.reason });
    }

    const user = await userRepository.findOrCreateByPhone(phone);
    const userPayload = { id: user.id, phone: user.phone };
    const token = generateToken(userPayload);
    return res.json({ verified: true, token, user });
  } catch (err) {
    console.error('User persistence error', err);
    return next(err);
  }
}

module.exports = { sendOtp, verifyOtp };
