import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Target,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  FileText,
  Lightbulb,
  CheckSquare,
  ArrowRight,
} from 'lucide-react';
import { Card, CardHeader, CardTitle } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { aiService } from '../../services/aiService';
import { toast } from 'sonner';

export function JobMatcherPage() {
  const location = useLocation();
  const [jobDescription, setJobDescription] = useState(
    location.state?.jobDescription ||
      `We are hiring a Senior Frontend Developer proficient in React.js, TypeScript, Next.js, Tailwind CSS, and REST API integration. Experience with state management (Redux Toolkit), GraphQL, and automated testing (Jest) is required.`
  );
  const [analyzing, setAnalyzing] = useState(false);
  const [matchResult, setMatchResult] = useState(null);

  const handleAnalyze = async () => {
    if (!jobDescription.trim()) {
      toast.error('Please enter a job description to analyze.');
      return;
    }

    setAnalyzing(true);
    try {
      const result = await aiService.matchJob('res-101', jobDescription);
      setMatchResult(result);
      toast.success('AI compatibility analysis generated!');
    } catch (err) {
      toast.error('Failed to run job matcher.');
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400 text-xs font-semibold mb-2">
          <Target className="w-3.5 h-3.5" />
          AI Job Description Compatibility Engine
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          AI Resume vs Job Description Matcher
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Paste any job description to evaluate your skill alignment, identify missing keywords, and get customized learning steps.
        </p>
      </div>

      {/* INPUT DUAL PANEL */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Resume Card */}
        <Card className="space-y-4">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-brand-600" /> Active Resume Context
            </CardTitle>
            <Badge variant="brand">Verified PDF</Badge>
          </CardHeader>
          <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-100 dark:border-slate-800 space-y-2">
            <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Alex_Morgan_Resume_2026.pdf
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Skills: React.js, JavaScript, Tailwind CSS, TypeScript, Redux, Node.js, Express.js, REST APIs, HTML5/CSS3.
            </p>
          </div>
        </Card>

        {/* Job Description Textarea Panel */}
        <Card className="space-y-4">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-brand-600" /> Target Job Description
            </CardTitle>
          </CardHeader>
          <textarea
            rows={5}
            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-3.5 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-brand-500 font-sans"
            placeholder="Paste job posting text here..."
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
          />
          <Button
            onClick={handleAnalyze}
            variant="primary"
            size="lg"
            className="w-full"
            isLoading={analyzing}
            icon={Target}
          >
            Analyze Compatibility
          </Button>
        </Card>
      </div>

      {/* ANALYSIS RESULTS PANEL */}
      {matchResult && (
        <div className="space-y-6">
          {/* Main Score Banner */}
          <div className="bg-gradient-to-br from-brand-700 via-brand-800 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="space-y-1 text-center sm:text-left">
                <span className="text-xs uppercase tracking-wider font-semibold text-brand-200">
                  Calculated Job Compatibility
                </span>
                <div className="flex items-baseline justify-center sm:justify-start gap-2">
                  <span className="text-5xl font-extrabold text-amber-300">
                    {matchResult.overallScore}%
                  </span>
                  <span className="text-sm font-semibold text-brand-100">
                    ({matchResult.matchCategory})
                  </span>
                </div>
                <p className="text-xs text-brand-200 mt-1">
                  High alignment detected for core React engineering responsibilities.
                </p>
              </div>

              <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-md border border-white/10 text-center">
                <div className="text-2xl font-bold text-white">7 / 10</div>
                <div className="text-xs text-brand-100">Required Skills Found</div>
              </div>
            </div>
          </div>

          {/* SKILLS BREAKDOWN GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Matched Skills */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="w-5 h-5" /> Matched Required Skills
                </CardTitle>
              </CardHeader>
              <div className="flex flex-wrap gap-2">
                {matchResult.matchedSkills.map((s, i) => (
                  <Badge key={i} variant="success">
                    {s}
                  </Badge>
                ))}
              </div>
            </Card>

            {/* Missing Skills */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-rose-600 dark:text-rose-400">
                  <AlertCircle className="w-5 h-5" /> Missing / Unmatched Skills
                </CardTitle>
              </CardHeader>
              <div className="flex flex-wrap gap-2">
                {matchResult.missingSkills.map((s, i) => (
                  <Badge key={i} variant="danger">
                    - {s}
                  </Badge>
                ))}
              </div>
            </Card>
          </div>

          {/* STRENGTHS & WEAKNESSES */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-brand-600" /> Candidate Strengths
                </CardTitle>
              </CardHeader>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                {matchResult.strengths.map((str, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{str}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-amber-600" /> Profile Gap Areas
                </CardTitle>
              </CardHeader>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                {matchResult.weaknesses.map((w, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          {/* LEARNING RECOMMENDATIONS */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-amber-500" /> Strategic Action Plan
              </CardTitle>
            </CardHeader>
            <div className="space-y-3">
              {matchResult.recommendations.map((rec, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 flex items-start gap-3"
                >
                  <div className="p-1 bg-amber-100 dark:bg-amber-950 text-amber-600 rounded-lg shrink-0 mt-0.5">
                    <CheckSquare className="w-4 h-4" />
                  </div>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{rec}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
