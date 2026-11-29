require('dotenv').config();
const mongoose = require('mongoose');
const Project = require('./models/Project');
const projects = [
  { title: 'Smart Waste Segregation', category: 'AI / Computer Vision', description: 'An intelligent waste detection concept that identifies waste categories and supports smarter segregation workflows.', tech: ['Python', 'YOLO', 'TensorFlow'], link: 'https://github.com/', featured: true },
  { title: 'Weather Station Anomaly Detection', category: 'Machine Learning', description: 'A software-focused system that detects unusual patterns in automatic weather station readings.', tech: ['Python', 'Pandas', 'Scikit-learn'], link: 'https://github.com/', featured: true },
  { title: 'Developer Portfolio', category: 'Full Stack', description: 'A responsive portfolio with a REST API, MongoDB-backed project data, and a contact form.', tech: ['React', 'Express', 'MongoDB'], link: 'https://github.com/', featured: true }
];
(async () => {
  try { await mongoose.connect(process.env.MONGODB_URI); await Project.deleteMany({}); await Project.insertMany(projects); console.log('Seeded sample projects'); }
  catch (err) { console.error(err); process.exitCode = 1; }
  finally { await mongoose.disconnect(); }
})();
