const Report = require('../models/Report');

// @desc  Get paginated reports for authenticated user
// @route GET /api/reports?page=1&limit=10
// @access Private
const getReports = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const [reports, totalCount] = await Promise.all([
      Report.find({ userId: req.user.id })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Report.countDocuments({ userId: req.user.id }),
    ]);

    res.status(200).json({
      reports,
      totalCount,
      page,
      totalPages: Math.ceil(totalCount / limit),
    });
  } catch (error) {
    next(error);
  }
};

// @desc  Get a single report by ID (ownership verified)
// @route GET /api/reports/:id
// @access Private
const getReportById = async (req, res, next) => {
  try {
    const report = await Report.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!report) {
      return res.status(404).json({ message: 'Report not found' });
    }

    res.status(200).json(report);
  } catch (error) {
    next(error);
  }
};

// @desc  Delete a report by ID (ownership verified)
// @route DELETE /api/reports/:id
// @access Private
const deleteReport = async (req, res, next) => {
  try {
    const report = await Report.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!report) {
      return res.status(404).json({ message: 'Report not found' });
    }

    await report.deleteOne();
    res.status(200).json({ message: 'Report deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getReports, getReportById, deleteReport };
