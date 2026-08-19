import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { Job } from '../models/Job.js';

dotenv.config();

const sampleJobs = [
  {
    title: 'Senior Frontend Engineer',
    company: 'Linear Systems',
    location: 'San Francisco, CA (Remote)',
    jobType: 'Full-time',
    workplaceType: 'Remote',
    salaryRange: { min: 140000, max: 175000, currency: 'USD' },
    experienceLevel: 'Senior',
    requiredSkills: ['React', 'TypeScript', 'Tailwind CSS', 'GraphQL', 'Next.js'],
    description: 'We are seeking a Senior Frontend Engineer to build high-performance, polished developer workflow interfaces.',
    responsibilities: [
      'Architect modular, scalable React components with strict TypeScript safety.',
      'Optimize bundle sizes, rendering bottlenecks, and web vitals for maximum speed.'
    ],
    benefits: ['Full Health Coverage', '401(k) Matching', '$3,000 Setup Stipend']
  },
  {
    title: 'Frontend UI/UX Developer',
    company: 'Vercel Labs',
    location: 'New York, NY (Hybrid)',
    jobType: 'Full-time',
    workplaceType: 'Hybrid',
    salaryRange: { min: 120000, max: 150000, currency: 'USD' },
    experienceLevel: 'Mid',
    requiredSkills: ['React', 'JavaScript', 'Tailwind CSS', 'Framer Motion', 'Vite'],
    description: 'Join our Frontend Platform team to build intuitive dashboards and interactive component libraries.',
    responsibilities: [
      'Develop reusable UI design components.',
      'Maintain component documentation.'
    ],
    benefits: ['Equity Options', 'Health Allowance']
  }
];

async function seed() {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/ai-careerhub';
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB for seeding...');
    await Job.deleteMany({});
    await Job.insertMany(sampleJobs);
    console.log('Sample jobs successfully seeded!');
    process.exit(0);
  } catch (err) {
    console.error('Seeding error:', err);
    process.exit(1);
  }
}

seed();
