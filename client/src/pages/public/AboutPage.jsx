import React from 'react';
import { Sparkles, Code2, Layers, Cpu, Server, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { Link } from 'react-router-dom';

export function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="px-3 py-1 bg-brand-50 text-brand-700 dark:bg-brand-950 dark:text-brand-300 text-xs font-semibold rounded-full">
          Portfolio Engineering Showcase
        </span>
        <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white">
          About AI CareerHub
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-300">
          AI CareerHub was architected to demonstrate senior frontend developer competencies: modular component design, state architecture, API integration, and AI-powered intelligence tools.
        </p>
      </div>

      {/* Tech Stack Highlights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="w-10 h-10 rounded-xl bg-sky-50 dark:bg-sky-950 text-sky-600 dark:text-sky-400 flex items-center justify-center font-bold">
            <Code2 className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Frontend Architecture</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Built with React 18, Vite, Tailwind CSS, React Hook Form, Lucide React, Framer Motion, and Recharts for fluid user interactions.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold">
            <Server className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Backend REST API</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Powered by Node.js, Express.js, JWT authentication middleware, Multer file parser, Helmet, and MongoDB Mongoose ORM models.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
            <Cpu className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">AI Processing Engine</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Integrates Gemini API / OpenAI structured JSON prompt pipelines to evaluate ATS formatting, skill matching, and gap analysis.
          </p>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center pt-8">
        <Link to="/register">
          <Button size="lg" variant="primary">
            Explore Dashboard & Tools
          </Button>
        </Link>
      </div>
    </div>
  );
}
