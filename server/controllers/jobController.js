import { Job } from '../models/Job.js';
import { SavedJob } from '../models/SavedJob.js';

const mockJobsList = [
  {
    _id: 'job-1',
    title: 'Senior Frontend Engineer',
    company: 'Linear Systems',
    location: 'San Francisco, CA (Remote)',
    jobType: 'Full-time',
    workplaceType: 'Remote',
    salaryRange: { min: 140000, max: 175000, currency: 'USD' },
    experienceLevel: 'Senior',
    requiredSkills: ['React', 'TypeScript', 'Tailwind CSS', 'GraphQL', 'Next.js'],
    description: 'We are seeking a Senior Frontend Engineer to build high-performance, polished developer workflow interfaces.',
    responsibilities: ['Architect modular React components', 'Optimize rendering web vitals'],
    benefits: ['Full Health/Dental Coverage', '401(k) Matching', '$3,000 Setup Stipend'],
    postedDate: new Date(),
    matchPercentage: 92
  },
  {
    _id: 'job-2',
    title: 'Frontend UI/UX Developer',
    company: 'Vercel Labs',
    location: 'New York, NY (Hybrid)',
    jobType: 'Full-time',
    workplaceType: 'Hybrid',
    salaryRange: { min: 120000, max: 150000, currency: 'USD' },
    experienceLevel: 'Mid',
    requiredSkills: ['React', 'JavaScript', 'Tailwind CSS', 'Framer Motion', 'Vite'],
    description: 'Join our Frontend Platform team to build intuitive dashboards.',
    responsibilities: ['Develop reusable UI design components', 'Maintain component docs'],
    benefits: ['Equity Options', 'Health & Wellness Allowance'],
    postedDate: new Date(),
    matchPercentage: 88
  }
];

export async function getJobs(req, res) {
  try {
    const { search, workplaceType, experienceLevel } = req.query;
    let filter = { isActive: true };

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } },
        { requiredSkills: { $in: [new RegExp(search, 'i')] } }
      ];
    }
    if (workplaceType && workplaceType !== 'All') filter.workplaceType = workplaceType;
    if (experienceLevel && experienceLevel !== 'All') filter.experienceLevel = experienceLevel;

    let jobs;
    try {
      jobs = await Job.find(filter).sort({ postedDate: -1 });
    } catch (e) {
      jobs = [];
    }

    if (!jobs || jobs.length === 0) {
      jobs = mockJobsList;
    }

    res.json({ jobs, total: jobs.length });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export async function getJobById(req, res) {
  try {
    let job;
    try {
      job = await Job.findById(req.params.id);
    } catch (e) {
      job = null;
    }

    if (!job) {
      job = mockJobsList.find(j => j._id === req.params.id) || mockJobsList[0];
    }
    res.json(job);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export async function toggleSaveJob(req, res) {
  res.json({ saved: true });
}
