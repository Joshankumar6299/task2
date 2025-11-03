const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Course = require('../models/Course');
const User = require('../models/User');

// Create course (professor)
router.post('/', auth, async (req, res) => {
  try {
    if (req.user.role !== 'professor') return res.status(403).json({ msg: 'Forbidden' });
    const { title, semester } = req.body;
    const c = new Course({ title, semester, professors: [req.user._id] });
    await c.save();
    res.json(c);
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

// Get courses for current user
router.get('/', auth, async (req, res) => {
  try {
    const q = req.user.role === 'professor'
      ? { professors: req.user._id }
      : { students: req.user._id };
    const courses = await Course.find(q).lean();
    res.json(courses);
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

// Enroll a student to a course (prof only)
router.post('/:id/enroll', auth, async (req, res) => {
  try {
    if (req.user.role !== 'professor') return res.status(403).json({ msg: 'Forbidden' });
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ msg: 'Course not found' });
    const { studentId } = req.body;
    const student = await User.findById(studentId);
    if (!student) return res.status(404).json({ msg: 'Student not found' });
    if (!course.students.includes(student._id)) { course.students.push(student._id); await course.save(); }
    res.json(course);
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

module.exports = router;
