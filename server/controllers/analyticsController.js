export async function getAnalyticsOverview(req, res) {
  res.json({
    kpis: {
      totalApplications: 24,
      interviews: 6,
      offers: 2,
      rejections: 4,
      interviewRate: 25.0,
      successRate: 8.3,
      avgResponseDays: 4.2
    },
    funnelData: [
      { stage: 'Applied', count: 24 },
      { stage: 'Shortlisted', count: 12 },
      { stage: 'Interview', count: 6 },
      { stage: 'Offer', count: 2 }
    ],
    weeklyActivity: [
      { week: 'Week 1', applications: 4, interviews: 1 },
      { week: 'Week 2', applications: 7, interviews: 2 },
      { week: 'Week 3', applications: 8, interviews: 2 },
      { week: 'Week 4', applications: 5, interviews: 1 }
    ],
    topRoles: [
      { role: 'Senior Frontend Engineer', count: 10 },
      { role: 'Frontend UI/UX Developer', count: 8 },
      { role: 'React Developer', count: 6 }
    ],
    skillGapsFrequency: [
      { skill: 'TypeScript (Advanced)', frequency: 8 },
      { skill: 'Next.js / SSR', frequency: 6 },
      { skill: 'GraphQL APIs', frequency: 5 },
      { skill: 'Jest / Testing', frequency: 4 }
    ]
  });
}
