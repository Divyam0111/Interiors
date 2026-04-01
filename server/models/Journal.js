const mongoose = require('mongoose');

const journalSchema = new mongoose.Schema({
  title: { type: String, required: true },
  tag: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String, required: true },
  isFeatured: { type: Boolean, default: false },
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Journal', journalSchema);
