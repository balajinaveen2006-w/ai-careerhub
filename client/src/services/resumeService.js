import { api } from './api';

const mockResumeData = {
  _id: 'res-101',
  fileName: 'Alex_Morgan_Resume_2026.pdf',
  uploadedAt: new Date().toISOString(),
  parsedData: {
    name: 'Alex Morgan',
    email: 'alex.morgan@example.com',
    phone: '+1 (555) 234-5678',
    education: [
      { institution: 'State University of Technology', degree: 'B.S. Computer Science', year: '2022' }
    ],
    skills: [
      'React.js', 'JavaScript (ES6+)', 'Tailwind CSS', 'TypeScript', 'Redux Toolkit',
      'Node.js', 'Express.js', 'REST APIs', 'HTML5/CSS3', 'Git/GitHub', 'Jest', 'Webpack'
    ],
    experience: [
      {
        company: 'Veloce Digital Systems',
        role: 'Frontend Developer',
        duration: '2023 - Present',
        summary: 'Architected responsive single-page applications using React, Tailwind CSS, and TypeScript. Improved Lighthouse performance scores by 34% through code-splitting and asset optimization.'
      },
      {
        company: 'CloudScale Labs',
        role: 'Junior Web Developer',
        duration: '2022 - 2023',
        summary: 'Built interactive dashboard components, integrated RESTful APIs, and maintained cross-browser UI compatibility.'
      }
    ],
    projects: [
      {
        title: 'AI CareerHub',
        description: 'AI-driven career platform featuring automated ATS resume scoring, job description compatibility matching, and Kanban application tracking.',
        techStack: ['React', 'Vite', 'Tailwind CSS', 'Express.js', 'MongoDB', 'Gemini API']
      },
      {
        title: 'DevMetrics Dashboard',
        description: 'Real-time engineering analytics portal visualizing GitHub pull requests and CI/CD deployment pipelines.',
        techStack: ['React', 'Recharts', 'TypeScript', 'REST APIs']
      }
    ],
    certifications: ['AWS Certified Cloud Practitioner', 'Meta Frontend Developer Professional Certificate']
  },
  analysis: {
    overallScore: 86,
    atsScore: 88,
    skillsScore: 92,
    experienceScore: 78,
    projectScore: 89,
    formattingScore: 85,
    extractedKeywords: ['React.js', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'REST APIs', 'State Management', 'Single Page Apps'],
    missingKeywords: ['Next.js', 'GraphQL', 'Docker', 'CI/CD Pipelines', 'Performance Benchmarking'],
    recommendations: [
      'Quantify results in work experience (e.g. "Increased conversion rate by 22%").',
      'Include Next.js and GraphQL to boost compatibility for senior frontend roles.',
      'Add direct links to live demo deployments for key personal projects.',
      'Ensure standard bullet formatting for optimal ATS parser extraction.'
    ]
  }
};

export const resumeService = {
  async uploadResume(file, onProgress) {
    const formData = new FormData();
    formData.append('resume', file);

    try {
      return await api.post('/resumes/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (progressEvent) => {
          if (onProgress && progressEvent.total) {
            const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
            onProgress(percent);
          }
        }
      });
    } catch (err) {
      // Mock upload for frontend testing
      return mockResumeData;
    }
  },

  async getActiveResume() {
    try {
      return await api.get('/resumes/active');
    } catch (err) {
      return mockResumeData;
    }
  },

  async getResumeAnalysis(id) {
    try {
      return await api.get(`/resumes/${id}/analysis`);
    } catch (err) {
      return mockResumeData;
    }
  },

  async deleteResume(id) {
    try {
      return await api.delete(`/resumes/${id}`);
    } catch (err) {
      return { success: true };
    }
  }
};
