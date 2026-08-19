import { api } from './api';

const mockMatchResult = {
  overallScore: 89,
  matchCategory: 'High Compatibility',
  matchedSkills: ['React.js', 'JavaScript (ES6+)', 'Tailwind CSS', 'TypeScript', 'REST APIs', 'Vite', 'HTML5/CSS3'],
  missingSkills: ['Next.js (App Router)', 'GraphQL', 'Jest Unit Testing'],
  strengths: [
    'Strong foundation in core React component architecture and modern state management.',
    'Proven experience building clean UI design systems with Tailwind CSS.',
    'Hands-on API integration background matching modern frontend standards.'
  ],
  weaknesses: [
    'Limited evidence of Server-Side Rendering (SSR) experience in Next.js.',
    'Missing automated unit testing suite setup (Jest/React Testing Library) in recent project highlights.'
  ],
  recommendations: [
    'Highlight any SSR or static site generator experience in your resume summary.',
    'Build a 1-day mini project using Next.js 14 App Router and link it in your portfolio.',
    'Add explicit mention of performance optimization techniques (code-splitting, memoization, lazy loading).'
  ]
};

export const aiService = {
  async matchJob(resumeId, jobDescription) {
    try {
      return await api.post('/ai/match-job', { resumeId, jobDescription });
    } catch (err) {
      // Mock response for client testing
      return mockMatchResult;
    }
  }
};
