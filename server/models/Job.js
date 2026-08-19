import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, index: true },
    company: { type: String, required: true, index: true },
    location: { type: String, required: true },
    jobType: { type: String, enum: ['Full-time', 'Part-time', 'Contract', 'Remote'], default: 'Full-time' },
    workplaceType: { type: String, enum: ['Onsite', 'Hybrid', 'Remote'], default: 'Remote' },
    salaryRange: { min: Number, max: Number, currency: { type: String, default: 'USD' } },
    experienceLevel: { type: String, enum: ['Entry', 'Mid', 'Senior'], default: 'Mid' },
    requiredSkills: [{ type: String, index: true }],
    description: { type: String, required: true },
    responsibilities: [String],
    benefits: [String],
    postedDate: { type: Date, default: Date.now },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Job = mongoose.model('Job', jobSchema);
