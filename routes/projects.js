const express = require('express');
const router = express.Router();
const Project = require('../models/Project');
const auth = require('../middleware/authMiddleware');

router.post('/', auth, async (req, res) => {
  const project = new Project({
    title: req.body.title,
    description: req.body.description,
    owner: req.user.userId
  });

  await project.save();
  res.json(project);
});

router.get('/', auth, async (req, res) => {
  const projects = await Project.find({ owner: req.user.userId });
  res.json(projects);
});

module.exports = router;