try { require('dotenv').config(); } catch (e) {}

const nodemailer = require('nodemailer');

const EMAIL_SERVICE = process.env.EMAIL_SERVICE || '';
const EMAIL_HOST = process.env.EMAIL_HOST || '';
const EMAIL_PORT = parseInt(process.env.EMAIL_PORT, 10) || 587;
const EMAIL_SECURE = process.env.EMAIL_SECURE === 'true';
const EMAIL_USER = process.env.EMAIL_USER || '';
const EMAIL_PASS = process.env.EMAIL_PASS || '';
const EMAIL_FROM = process.env.EMAIL_FROM || 'Family Heritage <no-reply@familyheritage.app>';

function isConfigured() {
  return !!(EMAIL_USER && EMAIL_PASS && (EMAIL_SERVICE || EMAIL_HOST));
}

function createTransporter() {
  if (!isConfigured()) {
    throw new Error('Email service credentials are not configured');
  }

  const config = {
    auth: {
      user: EMAIL_USER,
      pass: EMAIL_PASS,
    },
  };

  if (EMAIL_SERVICE) {
    config.service = EMAIL_SERVICE;
  } else {
    config.host = EMAIL_HOST;
    config.port = EMAIL_PORT;
    config.secure = EMAIL_SECURE;
  }

  return nodemailer.createTransport(config);
}

async function sendOtpViaEmail(email, code) {
  const transporter = createTransporter();

  const subject = 'Your Family Heritage OTP';
  const text = `Your Family Heritage OTP is ${code}`;

  const info = await transporter.sendMail({
    from: EMAIL_FROM,
    to: email,
    subject,
    text,
  });

  return {
    success: true,
    messageId: info.messageId,
  };
}

module.exports = {
  sendOtpViaEmail,
  isConfigured,
};
