const express = require('express');
const router = express.Router();
const Task = require('../models/Task');
const Project = require('../models/Project');

// DASHBOARD
router.get('/', async (req, res) => {
  try {
    const projects = await Project.countDocuments();
    const tasks = await Task.countDocuments();
    const done = await Task.countDocuments({ status: 'terminé' });

    res.json({
      projects,
      tasks,
      done
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;