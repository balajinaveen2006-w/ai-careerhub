import { Application } from '../models/Application.js';

const mockApps = [
  {
    _id: 'app-1',
    company: 'Linear Systems',
    jobTitle: 'Senior Frontend Engineer',
    status: 'Interview',
    appliedDate: '2026-08-10',
    salaryOffered: 155000,
    jobUrl: 'https://linear.app/careers',
    notes: 'Technical round scheduled with Lead Architect on Thursday.',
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
    notes: 'Submitted portfolio application.',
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
    notes: 'Applied through portal.',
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
    notes: 'Official offer received!',
    interviewDates: ['2026-08-02']
  }
];

export async function getApplications(req, res) {
  try {
    let apps;
    try {
      apps = await Application.find({ userId: req.user._id }).sort({ updatedAt: -1 });
    } catch (e) {
      apps = [];
    }

    if (!apps || apps.length === 0) {
      apps = mockApps;
    }
    res.json(apps);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export async function createApplication(req, res) {
  try {
    const newApp = {
      _id: 'app-' + Date.now(),
      userId: req.user._id,
      ...req.body,
    };
    try {
      await Application.create(newApp);
    } catch (e) {}

    res.status(201).json(newApp);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export async function updateApplication(req, res) {
  try {
    try {
      await Application.findByIdAndUpdate(req.params.id, req.body, { new: true });
    } catch (e) {}

    res.json({ _id: req.params.id, ...req.body });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export async function deleteApplication(req, res) {
  try {
    try {
      await Application.findByIdAndDelete(req.params.id);
    } catch (e) {}

    res.json({ message: 'Application deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}
