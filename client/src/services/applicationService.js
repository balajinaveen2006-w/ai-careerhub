import { api } from './api';

const mockApplications = [
  {
    _id: 'app-1',
    company: 'Linear Systems',
    jobTitle: 'Senior Frontend Engineer',
    status: 'Interview',
    appliedDate: '2026-08-10',
    salaryOffered: 155000,
    jobUrl: 'https://linear.app/careers',
    notes: 'Passed initial recruiter screening. Technical round scheduled with Lead Architect on Thursday.',
    interviewDates: ['2026-08-15', '2026-08-22']
  },
  {
    _id: 'app-2',
    company: 'Vercel Labs',
    jobTitle: 'Frontend UI/UX Developer',
    status: 'Shortlisted',
    appliedDate: '2026-08-12',
    salaryOffered: 140000,
    jobUrl: 'https://vercel.com/careers',
    notes: 'Recruiter reached out via LinkedIn. Submitted resume portfolio.',
    interviewDates: []
  },
  {
    _id: 'app-3',
    company: 'Stripe Product Suite',
    jobTitle: 'React Applications Developer',
    status: 'Applied',
    appliedDate: '2026-08-16',
    salaryOffered: 145000,
    jobUrl: 'https://stripe.com/jobs',
    notes: 'Applied through AI CareerHub portal with customized ATS resume.',
    interviewDates: []
  },
  {
    _id: 'app-4',
    company: 'Figma Engineering',
    jobTitle: 'UI Infrastructure Engineer',
    status: 'Offer',
    appliedDate: '2026-07-28',
    salaryOffered: 165000,
    jobUrl: 'https://figma.com/careers',
    notes: 'Official offer letter received! Negotiating base salary and equity vesting schedule.',
    interviewDates: ['2026-08-02', '2026-08-08', '2026-08-14']
  },
  {
    _id: 'app-5',
    company: 'Cloudflare',
    jobTitle: 'Frontend Developer (Edge Applications)',
    status: 'Rejected',
    appliedDate: '2026-07-15',
    salaryOffered: 130000,
    jobUrl: 'https://cloudflare.com/careers',
    notes: 'Role closed internally. Good feedback on technical take-home task.',
    interviewDates: ['2026-07-20']
  }
];

export const applicationService = {
  async getApplications() {
    try {
      return await api.get('/applications');
    } catch (err) {
      return mockApplications;
    }
  },

  async createApplication(appData) {
    try {
      return await api.post('/applications', appData);
    } catch (err) {
      const newApp = {
        _id: `app-${Date.now()}`,
        ...appData,
        appliedDate: appData.appliedDate || new Date().toISOString().split('T')[0],
        interviewDates: appData.interviewDate ? [appData.interviewDate] : []
      };
      return newApp;
    }
  },

  async updateApplication(id, appData) {
    try {
      return await api.put(`/applications/${id}`, appData);
    } catch (err) {
      return { _id: id, ...appData };
    }
  },

  async deleteApplication(id) {
    try {
      return await api.delete(`/applications/${id}`);
    } catch (err) {
      return { success: true };
    }
  }
};
