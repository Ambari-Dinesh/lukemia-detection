const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');
const { analyzeImage } = require('../controllers/analyzeController');

// POST /api/analyze (protected)
// Supports both file upload and URL mode
router.post('/', protect, upload.single('image'), analyzeImage);

module.exports = router;
