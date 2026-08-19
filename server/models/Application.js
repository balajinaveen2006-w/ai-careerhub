import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', default: null },
    company: { type: String, required: true },
    jobTitle: { type: String, required: true },
    jobUrl: { type: String, default: '' },
    status: {
      type: String,
      enum: ['Applied', 'Shortlisted', 'Interview', 'Offer', 'Rejected'],
      default: 'Applied',
      index: true,
    },
    appliedDate: { type: Date, default: Date.now },
    salaryOffered: Number,
    interviewDates: [Date],
    notes: { type: String, default: '' },
  },
  { timestamps: true }
);

export const Application = mongoose.model('Application', applicationSchema);
