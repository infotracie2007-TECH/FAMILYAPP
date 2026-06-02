try { require('dotenv').config(); } catch (e) {}

const INFOBIP_API_BASE = process.env.INFOBIP_API_BASE || 'https://6z1yzr.api.infobip.com';
const INFOBIP_API_KEY = process.env.INFOBIP_API_KEY;
const INFOBIP_APP_ID = process.env.INFOBIP_APP_ID;
const INFOBIP_PHONE_FROM = process.env.INFOBIP_PHONE_FROM;

function validateConfig() {
  return !!(INFOBIP_API_KEY && INFOBIP_APP_ID);
}

function isConfigured() {
  return validateConfig();
}

async function sendOtpViaSMS(toPhone, code) {
  if (!validateConfig()) {
    throw new Error('Infobip credentials not configured');
  }

  const endpoint = `${INFOBIP_API_BASE}/2fa/2/pin`;
  
  const payload = {
    applicationId: INFOBIP_APP_ID,
    messageId: `fh-${Date.now()}`,
    from: INFOBIP_PHONE_FROM || 'FamilyHeritage',
    to: toPhone,
    content: {
      messageText: `Your Family Heritage OTP: ${code}`,
    },
  };

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Authorization': `App ${INFOBIP_API_KEY}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Infobip SMS failed: ${response.status} - ${error}`);
    }

    const result = await response.json();
    return { success: true, infobipId: result.to || toPhone };
  } catch (err) {
    console.error('Infobip send error', err);
    throw err;
  }
}

module.exports = {
  sendOtpViaSMS,
  validateConfig,
  isConfigured,
};
