const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 100 },
  category: { type: String, default: 'Development', trim: true },
  description: { type: String, required: true, trim: true, maxlength: 700 },
  tech: [{ type: String, trim: true }],
  link: { type: String, default: 'https://github.com/' },
  featured: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Project', projectSchema);
