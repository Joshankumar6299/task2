const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Group = require('../models/Group');
const Course = require('../models/Course');
const User = require('../models/User');

// Create group (student)
router.post('/:courseId', auth, async (req, res) => {
  try {
    const { name, memberIds, leaderId } = req.body;
    // ensure course exists
    const course = await Course.findById(req.params.courseId);
    if (!course) return res.status(404).json({ msg: 'Course not found' });
    // Only students or allowed users can create; basic check
    const members = await User.find({ _id: { $in: memberIds } });
    const g = new Group({ course: course._id, name, members: members.map(m => m._id), leader: leaderId });
    await g.save();
    // update users groups array
    await User.updateMany({ _id: { $in: memberIds } }, { $addToSet: { groups: g._id } });
    res.json(g);
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

// Get groups for user in a course
router.get('/course/:courseId', auth, async (req, res) => {
  try {
    const groups = await Group.find({ course: req.params.courseId, members: req.user._id }).populate('members', 'name email');
    res.json(groups);
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

module.exports = router;
