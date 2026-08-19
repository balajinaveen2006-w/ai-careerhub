import { api } from './api';

const mockJobs = [
  {
    _id: 'job-1',
    title: 'Senior Frontend Engineer',
    company: 'Linear Systems',
    location: 'San Francisco, CA (Remote)',
    jobType: 'Full-time',
    workplaceType: 'Remote',
    salaryRange: { min: 140000, max: 175000, currency: 'USD' },
    experienceLevel: 'Senior',
    requiredSkills: ['React', 'TypeScript', 'Tailwind CSS', 'GraphQL', 'Next.js', 'State Management'],
    description: 'We are seeking a Senior Frontend Engineer to build high-performance, polished developer workflow interfaces. You will own client application architecture, design system implementation, and micro-frontend integrations.',
    responsibilities: [
      'Architect modular, scalable React components with strict TypeScript safety.',
      'Collaborate with UI/UX designers to translate Figma mocks into smooth, interactive applications.',
      'Optimize bundle sizes, rendering bottlenecks, and web vitals for maximum speed.'
    ],
    benefits: ['Full Health/Dental Coverage', '401(k) Matching 4%', 'Unlimited PTO', '$3,000 Annual Remote Setup Stipend'],
    postedDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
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
    requiredSkills: ['React', 'JavaScript', 'Tailwind CSS', 'Framer Motion', 'Vite', 'REST APIs'],
    description: 'Join our Frontend Platform team to build intuitive dashboards and interactive component libraries used by millions of web developers globally.',
    responsibilities: [
      'Develop reusable UI design components with clean accessible markups.',
      'Work alongside product managers to iterate on dashboard metrics and real-time alerts.',
      'Write end-to-end component tests and maintain component documentation.'
    ],
    benefits: ['Equity Options', 'Flexible Work Schedule', 'Health & Wellness Allowance'],
    postedDate: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    matchPercentage: 88
  },
  {
    _id: 'job-3',
    title: 'React Applications Developer',
    company: 'Stripe Product Suite',
    location: 'Seattle, WA (Remote)',
    jobType: 'Full-time',
    workplaceType: 'Remote',
    salaryRange: { min: 130000, max: 160000, currency: 'USD' },
    experienceLevel: 'Mid',
    requiredSkills: ['React', 'TypeScript', 'Redux Toolkit', 'REST APIs', 'Jest', 'Tailwind CSS'],
    description: 'Looking for a skilled React Developer to enhance payment checkout workflows and merchant portal analytics dashboards.',
    responsibilities: [
      'Implement robust payment forms and transaction table visualizers.',
      'Ensure WCAG AA accessibility compliance across all customer-facing surfaces.'
    ],
    benefits: ['Competitive Equity package', 'Comprehensive Health Plan', 'Learning & Education Grant'],
    postedDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    matchPercentage: 85
  },
  {
    _id: 'job-4',
    title: 'Full Stack Frontend Specialist',
    company: 'Notion Labs',
    location: 'Austin, TX (Onsite)',
    jobType: 'Full-time',
    workplaceType: 'Onsite',
    salaryRange: { min: 115000, max: 145000, currency: 'USD' },
    experienceLevel: 'Mid',
    requiredSkills: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'REST APIs'],
    description: 'Help construct real-time collaboration engines, rich text editor components, and workspace analytics integrations.',
    responsibilities: [
      'Bridge frontend React views with Node/Express REST API endpoints.',
      'Optimize database queries and JSON response payloads for fast client rendering.'
    ],
    benefits: ['Onsite Chef & Snacks', 'Commuter Benefits', '401(k) Match'],
    postedDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    matchPercentage: 81
  }
];

export const jobService = {
  async getJobs(params = {}) {
    try {
      return await api.get('/jobs', { params });
    } catch (err) {
      let filtered = [...mockJobs];
      if (params.search) {
        const q = params.search.toLowerCase();
        filtered = filtered.filter(
          j => j.title.toLowerCase().includes(q) || j.company.toLowerCase().includes(q) || j.requiredSkills.some(s => s.toLowerCase().includes(q))
        );
      }
      if (params.workplaceType && params.workplaceType !== 'All') {
        filtered = filtered.filter(j => j.workplaceType === params.workplaceType);
      }
      if (params.experienceLevel && params.experienceLevel !== 'All') {
        filtered = filtered.filter(j => j.experienceLevel === params.experienceLevel);
      }
      return { jobs: filtered, total: filtered.length, page: 1, totalPages: 1 };
    }
  },

  async getJobById(id) {
    try {
      return await api.get(`/jobs/${id}`);
    } catch (err) {
      return mockJobs.find(j => j._id === id) || mockJobs[0];
    }
  },

  async toggleSaveJob(id) {
    try {
      return await api.post(`/jobs/save/${id}`);
    } catch (err) {
      return { saved: true };
    }
  }
};
