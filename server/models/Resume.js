import mongoose from 'mongoose';

const resumeSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    fileName: { type: String, required: true },
    fileUrl: { type: String, default: '' },
    rawText: { type: String, required: true },
    parsedData: {
      name: String,
      email: String,
      phone: String,
      skills: [String],
      experience: [{ company: String, role: String, duration: String, summary: String }],
      education: [{ institution: String, degree: String, year: String }],
      projects: [{ title: String, description: String, techStack: [String] }],
    },
    analysis: {
      overallScore: { type: Number, min: 0, max: 100, default: 85 },
      atsScore: { type: Number, min: 0, max: 100, default: 88 },
      skillsScore: { type: Number, min: 0, max: 100, default: 90 },
      experienceScore: { type: Number, min: 0, max: 100, default: 80 },
      projectScore: { type: Number, min: 0, max: 100, default: 85 },
      extractedKeywords: [String],
      missingKeywords: [String],
      recommendations: [String],
    },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Resume = mongoose.model('Resume', resumeSchema);
