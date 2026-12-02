require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const explainRouter = require('./routes/explain');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/code_explainer';

mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 3000 })
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.warn('MongoDB unavailable (continuing without persistence):', err.message));

app.use('/api/explain', explainRouter);

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
  });
}

module.exports = app;
