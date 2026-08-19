import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  FileCheck,
  Target,
  Kanban,
  BarChart2,
  CheckCircle2,
  ChevronDown,
  Briefcase,
  Award,
  Zap,
  Users,
  ShieldCheck,
} from 'lucide-react';
import { Button } from '../../components/common/Button';
import { motion } from 'framer-motion';

const stats = [
  { label: 'Resume ATS Accuracy', value: '98.4%' },
  { label: 'Job Applications Tracked', value: '50,000+' },
  { label: 'Avg Interview Rate Boost', value: '3.2x' },
  { label: 'AI Match Analysis Time', value: '< 2 sec' },
];

const features = [
  {
    icon: FileCheck,
    title: 'Smart Resume Analyzer & ATS Inspector',
    description: 'Upload your resume to extract core technical skills, evaluate formatting impact, and uncover missing keywords before applying.',
  },
  {
    icon: Target,
    title: 'AI Job Description Matcher',
    description: 'Compare your resume directly against target job descriptions to calculate compatibility score (%) and pinpoint skill gaps.',
  },
  {
    icon: Kanban,
    title: 'Kanban Application Tracker',
    description: 'Organize your active job hunt across 5 status stages (Applied, Shortlisted, Interview, Offer, Rejected) with notes and dates.',
  },
  {
    icon: BarChart2,
    title: 'Career Growth & Funnel Analytics',
    description: 'Visualize your interview conversion rate, weekly submission velocity, and target skill trends with interactive charts.',
  },
];

const faqs = [
  {
    q: 'How does the AI Resume Score work?',
    a: 'Our AI engine parses your resume content using standard ATS extraction logic, cross-references industry standards for your target role, and scores formatting, skills density, and project impact.',
  },
  {
    q: 'Is my resume data kept private and secure?',
    a: 'Yes! We enforce strict JWT authentication and encrypt data in transit and at rest. Your data is strictly used for your personal dashboard insights.',
  },
  {
    q: 'Can I test the AI Job Matcher with any job posting?',
    a: 'Absolutely. Simply paste any job description into the AI Job Matcher tool to instantly see your compatibility score, matching skills, and missing technical requirements.',
  },
  {
    q: 'Does AI CareerHub support both desktop and mobile devices?',
    a: 'Yes. AI CareerHub is built with a fully responsive mobile-first architecture, ensuring an optimal experience on mobile, tablet, and desktop viewports.',
  },
];

export function LandingPage() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="space-y-24 pb-20">
      {/* HERO SECTION */}
      <section className="relative pt-12 pb-16 lg:pt-20 lg:pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          {/* Badge pill */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/80 border border-brand-200 dark:border-brand-800 text-brand-700 dark:text-brand-300 text-xs font-semibold mb-6"
          >
            <Sparkles className="w-4 h-4 text-brand-500" />
            <span>Next-Gen Career Intelligence & AI Match Engine</span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white max-w-4xl mx-auto leading-tight"
          >
            Turn Your Resume Into Your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 via-brand-500 to-sky-400">
              Career Strategy
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed"
          >
            Analyze your resume, discover relevant opportunities, identify skill gaps, and track your career progress in one intelligent platform.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/register">
              <Button size="lg" variant="primary" icon={ArrowRight}>
                Analyze My Resume
              </Button>
            </Link>
            <Link to="/features">
              <Button size="lg" variant="outline">
                Explore Platform Features
              </Button>
            </Link>
          </motion.div>

          {/* Interactive UI Mockup Hero Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-12 max-w-5xl mx-auto glass-panel rounded-3xl p-4 sm:p-6 shadow-2xl shadow-brand-500/10 border border-slate-200/80 dark:border-slate-800 text-left"
          >
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4 mb-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-500" />
                <div className="w-3 h-3 rounded-full bg-amber-500" />
                <div className="w-3 h-3 rounded-full bg-emerald-500" />
                <span className="text-xs font-medium text-slate-400 ml-2">AI CareerHub Live Intelligence View</span>
              </div>
              <span className="px-3 py-1 bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 text-xs font-semibold rounded-full">
                Score: 89/100 (ATS Verified)
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-slate-50 dark:bg-slate-900/90 rounded-2xl p-4 border border-slate-200/60 dark:border-slate-800">
                <div className="text-xs text-slate-400 font-semibold mb-1">ATS Optimization</div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white">92%</div>
                <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-1 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> High parser compatibility
                </p>
              </div>
              <div className="bg-slate-50 dark:bg-slate-900/90 rounded-2xl p-4 border border-slate-200/60 dark:border-slate-800">
                <div className="text-xs text-slate-400 font-semibold mb-1">Target Job Match</div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white">88%</div>
                <p className="text-xs text-brand-600 dark:text-brand-400 mt-1 flex items-center gap-1">
                  <Target className="w-3.5 h-3.5" /> 7 of 8 core skills matched
                </p>
              </div>
              <div className="bg-slate-50 dark:bg-slate-900/90 rounded-2xl p-4 border border-slate-200/60 dark:border-slate-800">
                <div className="text-xs text-slate-400 font-semibold mb-1">Applications Velocity</div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white">12 / wk</div>
                <p className="text-xs text-purple-600 dark:text-purple-400 mt-1 flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5" /> 25% Interview rate
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="bg-white dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, idx) => (
              <div key={idx} className="space-y-1">
                <div className="text-3xl sm:text-4xl font-extrabold text-brand-600 dark:text-brand-400">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">
            Everything You Need to Land Your Target Frontend Role
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400">
            Modular tools built specifically for modern software engineers, UI developers, and tech professionals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, idx) => {
            const Icon = f.icon;
            return (
              <div
                key={idx}
                className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-brand-500/50 transition-all duration-200 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">{f.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {f.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-slate-100/70 dark:bg-slate-900/50 border-y border-slate-200 dark:border-slate-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">How AI CareerHub Works</h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
              Three simple steps to optimize your resume and streamline your job search.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 relative">
              <div className="text-4xl font-extrabold text-brand-200 dark:text-brand-950 mb-3">01</div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Upload & Parse Resume</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Drag and drop your PDF resume. Our parser extracts skills, experience, education, and project details instantly.
              </p>
            </div>
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 relative">
              <div className="text-4xl font-extrabold text-brand-200 dark:text-brand-950 mb-3">02</div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Run AI Match & Fix Gaps</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Compare your profile with target job descriptions to identify missing technical keywords and receive concrete recommendations.
              </p>
            </div>
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 relative">
              <div className="text-4xl font-extrabold text-brand-200 dark:text-brand-950 mb-3">03</div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Track & Convert Offers</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Manage applications using the Kanban board and monitor your interview conversion rate with real-time analytics.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">Frequently Asked Questions</h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
            Everything you need to know about the AI CareerHub intelligence platform.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                className="w-full px-6 py-4 text-left font-semibold text-slate-900 dark:text-slate-100 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-slate-400 transition-transform ${
                    openFaq === idx ? 'rotate-180 text-brand-500' : ''
                  }`}
                />
              </button>
              {openFaq === idx && (
                <div className="px-6 pb-4 text-sm text-slate-600 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800/60 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-brand-600 to-brand-800 rounded-3xl p-8 sm:p-12 text-center text-white shadow-xl shadow-brand-600/20 relative overflow-hidden">
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4 relative z-10">
            Ready to Elevate Your Frontend Career?
          </h2>
          <p className="text-brand-100 max-w-xl mx-auto text-base mb-8 relative z-10">
            Join thousands of developers using AI CareerHub to optimize their resumes, target top tech roles, and land more interviews.
          </p>
          <div className="flex justify-center gap-4 relative z-10">
            <Link to="/register">
              <Button size="lg" className="bg-white text-brand-900 hover:bg-brand-50">
                Get Started Free
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
