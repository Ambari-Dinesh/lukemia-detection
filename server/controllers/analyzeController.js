const axios = require('axios');
const cloudinary = require('../config/cloudinary');
const Report = require('../models/Report');

// ── Helpers ───────────────────────────────────────────────────────────────────

/**
 * Convert model risk_level to our internal format.
 * Model returns "VERY_HIGH" (underscore); we store "VERY HIGH" (space).
 */
const normaliseRiskLevel = (apiRisk) => {
  if (!apiRisk) return null;
  const map = {
    VERY_HIGH: 'VERY HIGH',
    HIGH:      'HIGH',
    MODERATE:  'MODERATE',
    LOW:       'LOW',
  };
  return map[apiRisk.toUpperCase()] || null;
};

/**
 * Fallback: compute risk level locally from leukemia ratio.
 */
const computeRiskLevel = (ratio) => {
  if (ratio < 0.1) return 'LOW';
  if (ratio < 0.3) return 'MODERATE';
  if (ratio < 0.5) return 'HIGH';
  return 'VERY HIGH';
};

/**
 * Upload a base64 image string to Cloudinary.
 * Returns the secure_url or empty string on failure.
 */
const uploadBase64ToCloudinary = async (base64String) => {
  try {
    const dataUri = `data:image/jpeg;base64,${base64String}`;
    const result = await cloudinary.uploader.upload(dataUri, {
      folder: 'leukemia-detection/annotated',
      resource_type: 'image',
    });
    return result.secure_url;
  } catch (err) {
    console.error('Cloudinary annotated image upload failed:', err.message);
    return '';
  }
};

// ── Controller ────────────────────────────────────────────────────────────────

// @desc  Analyze an image (URL or uploaded file) via HF API, save report
// @route POST /api/analyze
// @access Private
const analyzeImage = async (req, res, next) => {
  try {
    let imageURL = null;

    // Mode 1: URL provided in request body
    if (req.body.image_url) {
      imageURL = req.body.image_url;
    }
    // Mode 2: File uploaded via Multer → Cloudinary
    else if (req.file && req.file.path) {
      imageURL = req.file.path;
    }

    if (!imageURL) {
      return res.status(400).json({ message: 'Please provide an image URL or upload a file.' });
    }

    // ── Call the Hugging Face inference API ──────────────────────────────────
    let hfData;
    try {
      console.log('[HF API] calling:', process.env.HF_API_URL, '| image:', imageURL);
      const hfResponse = await axios.post(
        process.env.HF_API_URL,
        { image_url: imageURL },
        { timeout: 60000 }
      );
      hfData = hfResponse.data;
    } catch (hfError) {
      const msg = hfError.response?.data?.detail || hfError.message || 'Hugging Face API error';
      return res.status(502).json({ message: `AI inference failed: ${msg}` });
    }

    // ── Parse response ───────────────────────────────────────────────────────
    const totalCells    = hfData.total_cells    || 0;
    const leukemicCells = hfData.leukemic_cells || 0;
    const leukemiaRatio = totalCells > 0 ? leukemicCells / totalCells : (hfData.leukemia_ratio || 0);

    // Risk level: prefer model's value, fall back to local computation
    const modelRisk = normaliseRiskLevel(hfData.risk_level);
    const riskLevel = modelRisk || computeRiskLevel(leukemiaRatio);

    // ── Upload annotated image to Cloudinary (if provided) ───────────────────
    let annotatedImageURL = '';
    if (hfData.annotated_image) {
      annotatedImageURL = await uploadBase64ToCloudinary(hfData.annotated_image);
    }

    // ── Map cells array ──────────────────────────────────────────────────────
    const cells = Array.isArray(hfData.cells)
      ? hfData.cells.map((c) => ({
          cell_id:    c.cell_id,
          label:      c.label || 'Unknown',        // "Leukemic" or "Normal"
          confidence: c.confidence ?? 0,
          crop_url:   c.crop_url || '',             // empty if model doesn't provide
          bbox:       Array.isArray(c.bbox) ? c.bbox : [],  // [x1,y1,x2,y2]
        }))
      : [];

    // ── Create & save report ─────────────────────────────────────────────────
    const report = await Report.create({
      userId:           req.user.id,
      imageURL,
      annotatedImageURL,
      detected:         hfData.detected !== undefined ? hfData.detected : totalCells > 0,
      totalCells,
      leukemicCells,
      leukemiaRatio:    parseFloat(leukemiaRatio.toFixed(4)),
      riskLevel,
      cells,
    });

    res.status(201).json(report);
  } catch (error) {
    next(error);
  }
};

module.exports = { analyzeImage };
