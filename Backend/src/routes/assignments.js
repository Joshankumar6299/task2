const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Assignment = require('../models/Assignment');
const Course = require('../models/Course');
const Group = require('../models/Group');
const User = require('../models/User');
const mongoose = require('mongoose');

// Create assignment (professor)
router.post('/:courseId', auth, async (req, res) => {
  try {
    if (req.user.role !== 'professor') return res.status(403).json({ msg: 'Forbidden' });
    const { title, description, deadline, onedrive, submissionType } = req.body;
    const course = await Course.findById(req.params.courseId);
    if (!course) return res.status(404).json({ msg: 'Course not found' });
    const a = new Assignment({
      course: course._id,
      title, description, deadline,
      onedrive, submissionType
    });
    await a.save();
    res.json(a);
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

// List assignments for a course (prof/student)
router.get('/course/:courseId', auth, async (req, res) => {
  try {
    const assigns = await Assignment.find({ course: req.params.courseId }).lean();
    res.json(assigns);
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

// Acknowledge an assignment
// Behavior:
// - individual: add acknowledgement entry for user
// - group: only group leader can ack; when leader acks, create ack entries for each group member
router.post('/:id/ack', auth, async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id);
    if (!assignment) return res.status(404).json({ msg: 'Assignment not found' });
    const courseId = assignment.course;
    if (assignment.submissionType === 'individual') {
      // Check user is enrolled
      const already = assignment.acknowledgements.find(a => a.user.toString() === req.user._id.toString());
      if (!already) {
        assignment.acknowledgements.push({ user: req.user._id });
        await assignment.save();
      }
      return res.json({ success: true, assignment });
    } else {
      // group ack flow: user must be group leader for a group in the same course
      const group = await Group.findOne({ course: courseId, leader: req.user._id }).populate('members');
      if (!group) return res.status(403).json({ msg: 'You are not a group leader for this course' });
      // Add ack for every member (ensure unique)
      const memberIds = group.members.map(m => m._id.toString());
      // Add ack only if not present
      memberIds.forEach(mid => {
        const exists = assignment.acknowledgements.some(a => a.user.toString() === mid);
        if (!exists) assignment.acknowledgements.push({ user: mongoose.Types.ObjectId(mid) });
      });
      await assignment.save();
      return res.json({ success: true, assignment });
    }
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

module.exports = router;
