import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Github, Twitter, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-1">
            <Link to="/" className="flex items-center gap-2">
              <div className="p-1.5 bg-brand-600 rounded-xl text-white">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="font-bold text-lg text-slate-900 dark:text-white">
                AI <span className="text-brand-600 dark:text-brand-400">CareerHub</span>
              </span>
            </Link>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Empowering frontend developers and engineers with AI-powered resume intelligence, ATS optimization, and match analytics.
            </p>
            <div className="flex gap-4 text-slate-400">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-brand-500 transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-brand-500 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-brand-500 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 uppercase tracking-wider mb-4">
              Platform
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li><Link to="/features" className="hover:text-brand-500 transition-colors">Resume Analyzer</Link></li>
              <li><Link to="/features" className="hover:text-brand-500 transition-colors">AI Job Matcher</Link></li>
              <li><Link to="/features" className="hover:text-brand-500 transition-colors">Application Kanban</Link></li>
              <li><Link to="/features" className="hover:text-brand-500 transition-colors">Career Analytics</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 uppercase tracking-wider mb-4">
              Resources
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li><Link to="/about" className="hover:text-brand-500 transition-colors">About Project</Link></li>
              <li><a href="#faq" className="hover:text-brand-500 transition-colors">FAQ</a></li>
              <li><a href="https://github.com" className="hover:text-brand-500 transition-colors">Documentation</a></li>
              <li><a href="https://github.com" className="hover:text-brand-500 transition-colors">API Docs</a></li>
            </ul>
          </div>

          {/* Legal / Built for showcase */}
          <div>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 uppercase tracking-wider mb-4">
              Frontend Showcase
            </h4>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-3">
              Built with React 18, Vite, Tailwind CSS, Recharts, and Express.js REST services.
            </p>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-brand-50 text-brand-700 dark:bg-brand-950 dark:text-brand-300">
              Production Portfolio Project
            </span>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-800 text-center text-xs text-slate-500 dark:text-slate-400">
          © {new Date().getFullYear()} AI CareerHub. Built for senior frontend developer portfolios.
        </div>
      </div>
    </footer>
  );
}
