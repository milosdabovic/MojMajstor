const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { searchMasters, getMasterById, rateMaster } = require('../controllers/mastersController');

router.get('/search', searchMasters);
router.get('/:id', getMasterById);
router.post('/:id/rate', protect, rateMaster);

module.exports = router;