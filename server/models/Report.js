const mongoose = require('mongoose');

const cellSchema = new mongoose.Schema({
  cell_id:    { type: Number },
  label:      { type: String },       // "Leukemic" or "Normal"
  confidence: { type: Number },
  crop_url:   { type: String, default: '' },   // kept for backward compat
  bbox:       { type: [Number], default: [] },  // [x1, y1, x2, y2]
});

const reportSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  imageURL: {
    type: String,
    required: true,
  },
  // Annotated image returned by the HF model (URL after uploading base64 to Cloudinary)
  annotatedImageURL: {
    type: String,
    default: '',
  },
  detected: {
    type: Boolean,
    default: false,
  },
  totalCells: {
    type: Number,
    default: 0,
  },
  leukemicCells: {
    type: Number,
    default: 0,
  },
  leukemiaRatio: {
    type: Number,
    default: 0,
  },
  riskLevel: {
    type: String,
    // Accept both "VERY HIGH" (space) and "VERY_HIGH" (underscore) from model
    enum: ['LOW', 'MODERATE', 'HIGH', 'VERY HIGH'],
    default: 'LOW',
  },
  cells: [cellSchema],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Report = mongoose.model('Report', reportSchema);
module.exports = Report;
