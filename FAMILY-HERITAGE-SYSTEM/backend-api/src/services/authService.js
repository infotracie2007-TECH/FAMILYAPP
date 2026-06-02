// FIXED: Swapped out SMS service config for an email service config (e.g., Resend, Nodemailer, or SendGrid)
const { sendOtpViaEmail, isConfigured } = require('../config/emailService');

// Simple in-memory OTP store for demo purposes: email -> { code, expires }
const otps = new Map();

function generateOtp() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// FIXED: Changed parameter from 'phone' to 'email' to match your cross-platform strategy
async function sendOtp(email) {
  const code = generateOtp();
  const expires = Date.now() + 5 * 60 * 1000; // 5 minutes
  
  // Normalize email to lowercase to prevent casing errors during verification
  const normalizedEmail = email.toLowerCase().trim();
  otps.set(normalizedEmail, { code, expires });

  // If Email environment is configured, attempt to send; otherwise log the OTP (dev mode)
  if (isConfigured()) {
    try {
      await sendOtpViaEmail(normalizedEmail, code);
    } catch (err) {
      console.error('Email send error:', err);
      throw err;
    }
  } else {
    // This allows you to test family logins on Windows, Mac, iOS, and Android without paying for emails
    console.log(`[DEV-OTP] Sent Email OTP to ${normalizedEmail}: ${code}`);
  }

  return { success: true, expiresAt: expires };
}

// FIXED: Changed verification logic to use 'email' instead of 'phone'
function verifyOtp(email, code) {
  const normalizedEmail = email.toLowerCase().trim();
  const record = otps.get(normalizedEmail);
  
  if (!record) return { verified: false, reason: 'no_otp' };
  if (Date.now() > record.expires) {
    otps.delete(normalizedEmail);
    return { verified: false, reason: 'expired' };
  }
  if (record.code !== code) return { verified: false, reason: 'invalid' };
  
  otps.delete(normalizedEmail);
  return { verified: true };
}

module.exports = { sendOtp, verifyOtp };
