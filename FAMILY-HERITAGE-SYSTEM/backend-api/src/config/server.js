try { require('dotenv').config(); } catch (e) {}

const env = process.env.NODE_ENV || 'development';
const port = process.env.PORT || 3000;

module.exports = {
  env,
  port,
  isProduction: env === 'production',
};
