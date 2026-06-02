const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');

// Protected endpoint returning the current user payload from the token
router.get('/me', authMiddleware, (req, res) => {
  const user = req.user || null;
  return res.json({ user });
});

module.exports = router;
