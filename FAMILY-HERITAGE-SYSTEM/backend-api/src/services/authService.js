const twilio = require('twilio');

// Simple in-memory OTP store for demo purposes: phone -> { code, expires }
const otps = new Map();

function generateOtp() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

async function sendOtp(phone) {
  const code = generateOtp();
  const expires = Date.now() + 5 * 60 * 1000; // 5 minutes
  otps.set(phone, { code, expires });

  // If Twilio env is configured, attempt to send SMS; otherwise log the OTP (dev mode)
  if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN && process.env.TWILIO_PHONE_FROM) {
    try {
      const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
      await client.messages.create({
        body: `Your Family Heritage OTP: ${code}`,
        from: process.env.TWILIO_PHONE_FROM,
        to: phone,
      });
    } catch (err) {
      console.error('Twilio send error', err);
      throw err;
    }
  } else {
    console.log(`[DEV-OTP] Send OTP to ${phone}: ${code}`);
  }

  return { success: true, expiresAt: expires };
}

function verifyOtp(phone, code) {
  const record = otps.get(phone);
  if (!record) return { verified: false, reason: 'no_otp' };
  if (Date.now() > record.expires) {
    otps.delete(phone);
    return { verified: false, reason: 'expired' };
  }
  if (record.code !== code) return { verified: false, reason: 'invalid' };
  otps.delete(phone);
  return { verified: true };
}

module.exports = { sendOtp, verifyOtp };
