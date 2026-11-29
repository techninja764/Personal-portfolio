const express = require('express');
const Project = require('../models/Project');
const router = express.Router();

// GET /api/projects — public project list
router.get('/', async (req, res, next) => {
  try {
    const projects = await Project.find().sort({ featured: -1, createdAt: -1 }).lean();
    res.json(projects);
  } catch (err) { next(err); }
});

// GET /api/projects/:id — single project
router.get('/:id', async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found' });
    res.json(project);
  } catch (err) { next(err); }
});

module.exports = router;
