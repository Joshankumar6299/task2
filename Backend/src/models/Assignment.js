const mongoose = require('mongoose');

const AckSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  ts: { type: Date, default: Date.now }
}, { _id: false });

const AssignmentSchema = new mongoose.Schema({
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  title: { type: String, required: true },
  description: { type: String },
  deadline: { type: Date },
  onedrive: { type: String },
  submissionType: { type: String, enum: ['individual', 'group'], default: 'individual' },
  // acknowledgements — for individual: per student; for group: stored by group id leader ack triggers group ack logic
  acknowledgements: [{ type: AckSchema }]
}, { timestamps: true });

module.exports = mongoose.model('Assignment', AssignmentSchema);
