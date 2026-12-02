const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const { generateExplanation } = require('../utils/geminiClient');
const Explanation = require('../models/Explanation');

// Simple language detection (fallback)
function detectLanguage(code) {
  if (/#include\s*<.*>/m.test(code) || /int\s+main\s*\(/m.test(code)) return 'C/C++';
  if (/def\s+\w+\s*\(/m.test(code)) return 'Python';
  if (/public\s+class\s+/m.test(code) || /System\.out\.println/m.test(code)) return 'Java';
  return 'unknown';
}

router.post('/', async (req, res) => {
  const { code, language } = req.body || {};
  if (typeof code !== 'string' || !code.trim()) {
    return res.status(400).json({ error: 'code is required' });
  }
  const lang = language || detectLanguage(code);
  const prompt = `Explain the following ${lang} code in clear, concise language.\n\n${code}`;
  try {
    const explanation = await generateExplanation(prompt);
    // Optional persistence when MongoDB is connected
    if (mongoose.connection.readyState === 1) {
      try {
        const doc = new Explanation({ code, language: lang, explanation });
        await doc.save();
      } catch (dbErr) {
        console.warn('Failed to save explanation to MongoDB:', dbErr.message);
      }
    }
    res.json({ explanation, language: lang });
  } catch (err) {
    console.error('Explain error:', err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
