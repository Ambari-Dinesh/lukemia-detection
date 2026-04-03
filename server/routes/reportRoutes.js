const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { getReports, getReportById, deleteReport } = require('../controllers/reportController');

// GET /api/reports?page=1&limit=10 (protected)
router.get('/', protect, getReports);

// GET /api/reports/:id (protected)
router.get('/:id', protect, getReportById);

// DELETE /api/reports/:id (protected)
router.delete('/:id', protect, deleteReport);

module.exports = router;
