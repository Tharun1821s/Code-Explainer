const mongoose = require('mongoose');

const ExplanationSchema = new mongoose.Schema({
  code: { type: String, required: true },
  language: { type: String, required: true },
  explanation: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Explanation', ExplanationSchema);
