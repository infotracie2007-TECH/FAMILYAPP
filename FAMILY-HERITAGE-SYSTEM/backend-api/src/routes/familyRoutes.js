const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const familyController = require('../controllers/familyController');

const router = express.Router();

router.use(authMiddleware);

router.get('/members', familyController.listMembers);
router.post('/members', familyController.createMember);
router.get('/relationships', familyController.listRelationships);
router.post('/relationships', familyController.createRelationship);
router.get('/tree', familyController.getTree);

module.exports = router;
