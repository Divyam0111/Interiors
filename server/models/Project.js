const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, required: true },
  location: { type: String, required: true },
  year: { type: String, required: true },
  image: { type: String, required: true },
  index: { type: Number, required: true },
  isWide: { type: Boolean, default: false }
});

module.exports = mongoose.model('Project', projectSchema);
