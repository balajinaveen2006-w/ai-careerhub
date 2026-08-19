import React from 'react';
import { FileText, Target, Kanban, BarChart3, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../../components/common/Button';

const featureList = [
  {
    icon: FileText,
    title: 'ATS Resume Score & Skill Extractor',
    badge: 'Core Engine',
    desc: 'Parse PDF resumes automatically to detect core technical skills, education history, and experience impacts. Receive a score out of 100 with actionable formatting recommendations.',
    details: ['PDF text parsing', 'ATS compatibility analysis', 'Keyword density scoring', 'Formatting tips']
  },
  {
    icon: Target,
    title: 'AI Job Description Matcher',
    badge: 'AI Powered',
    desc: 'Compare any uploaded resume with target job postings. Get exact compatibility percentages, matched skills lists, and specific missing skills gaps.',
    details: ['Overall match score (%)', 'Matched skills tags', 'Missing skill breakdown', 'Learning recommendations']
  },
  {
    icon: Kanban,
    title: 'Kanban Application Tracker',
    badge: 'Productivity',
    desc: 'Track job applications across 5 stages: Applied, Shortlisted, Interview, Offer, and Rejected. Store notes, interview dates, target salaries, and URLs.',
    details: ['5 Status columns', 'Add/edit application modal', 'Interview date tracking', 'Notes & salary logging']
  },
  {
    icon: BarChart3,
    title: 'Career Growth Analytics',
    badge: 'Data Visualizer',
    desc: 'Interactive Recharts dashboard visualizing interview conversion rates, application velocity by week, most targeted roles, and recurring skill gaps.',
    details: ['Funnel chart', 'Weekly velocity chart', 'Target role distribution', 'Missing skills frequency']
  }
];

export function FeaturesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white">
          Platform Features Overview
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-300">
          Discover all the career intelligence tools designed to accelerate your job hunt and optimize your resume.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {featureList.map((f, idx) => {
          const Icon = f.icon;
          return (
            <div key={idx} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 space-y-6">
              <div className="flex items-center justify-between">
                <div className="p-3 bg-brand-50 dark:bg-brand-950/80 text-brand-600 dark:text-brand-400 rounded-2xl">
                  <Icon className="w-6 h-6" />
                </div>
                <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-full">
                  {f.badge}
                </span>
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">{f.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{f.desc}</p>
              </div>
              <ul className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800/80">
                {f.details.map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      <div className="text-center pt-6">
        <Link to="/register">
          <Button size="lg" variant="primary">
            Try AI CareerHub Free
          </Button>
        </Link>
      </div>
    </div>
  );
}
