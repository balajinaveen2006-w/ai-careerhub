import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Award,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  FileCode2,
  FileSearch,
  CheckSquare,
  ArrowRight,
} from 'lucide-react';
import { Card, CardHeader, CardTitle } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { Skeleton } from '../../components/common/Skeleton';
import { resumeService } from '../../services/resumeService';
import { Link } from 'react-router-dom';

export function ResumeAnalyzerPage() {
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadAnalysis() {
      try {
        const res = await resumeService.getActiveResume();
        setAnalysis(res.analysis);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadAnalysis();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-40 w-full" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Skeleton className="h-48" />
          <Skeleton className="h-48" />
          <Skeleton className="h-48" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Page Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            AI Resume Analyzer Engine
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            ATS Compatibility Insights
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            In-depth evaluation of resume formatting, ATS parser friendliness, and missing engineering keywords.
          </p>
        </div>

        <Link to="/job-matcher">
          <Button variant="primary" size="md" icon={ArrowRight}>
            Compare With Target Job
          </Button>
        </Link>
      </div>

      {/* OVERALL SCORE BANNER */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-brand-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-700/50">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
          <div className="text-center md:text-left space-y-1">
            <span className="text-xs uppercase tracking-wider font-semibold text-slate-400">
              Overall Resume Score
            </span>
            <div className="flex items-baseline justify-center md:justify-start gap-2">
              <span className="text-5xl font-extrabold text-brand-400">
                {analysis?.overallScore || 86}
              </span>
              <span className="text-lg text-slate-400">/ 100</span>
            </div>
            <p className="text-xs text-emerald-400 flex items-center justify-center md:justify-start gap-1 pt-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Strong Frontend Candidate Profile
            </p>
          </div>

          <div className="md:col-span-3 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center border-t md:border-t-0 md:border-l border-slate-700/60 pt-4 md:pt-0 md:pl-6">
            <div className="space-y-1">
              <div className="text-xs text-slate-400 font-medium">ATS Compatibility</div>
              <div className="text-2xl font-bold text-white">{analysis?.atsScore || 88}%</div>
            </div>
            <div className="space-y-1">
              <div className="text-xs text-slate-400 font-medium">Skills Coverage</div>
              <div className="text-2xl font-bold text-white">{analysis?.skillsScore || 92}%</div>
            </div>
            <div className="space-y-1">
              <div className="text-xs text-slate-400 font-medium">Experience Impact</div>
              <div className="text-2xl font-bold text-white">{analysis?.experienceScore || 78}%</div>
            </div>
            <div className="space-y-1">
              <div className="text-xs text-slate-400 font-medium">Projects & Code</div>
              <div className="text-2xl font-bold text-white">{analysis?.projectScore || 89}%</div>
            </div>
          </div>
        </div>
      </div>

      {/* KEYWORD DENSITY ANALYSIS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Found Keywords */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="w-5 h-5" /> Detected Core Keywords
            </CardTitle>
          </CardHeader>
          <div className="flex flex-wrap gap-2">
            {analysis?.extractedKeywords?.map((kw, i) => (
              <Badge key={i} variant="success">
                {kw}
              </Badge>
            ))}
          </div>
        </Card>

        {/* Missing Keywords */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
              <AlertCircle className="w-5 h-5" /> Suggested Missing Keywords
            </CardTitle>
          </CardHeader>
          <div className="flex flex-wrap gap-2">
            {analysis?.missingKeywords?.map((kw, i) => (
              <Badge key={i} variant="warning">
                + {kw}
              </Badge>
            ))}
          </div>
        </Card>
      </div>

      {/* ACTIONABLE RECOMMENDATIONS */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-brand-600" /> Actionable Resume Improvement Steps
          </CardTitle>
        </CardHeader>
        <div className="space-y-3">
          {analysis?.recommendations?.map((rec, index) => (
            <div
              key={index}
              className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 flex items-start gap-3"
            >
              <div className="p-1 bg-brand-100 dark:bg-brand-950 text-brand-600 dark:text-brand-400 rounded-lg shrink-0 mt-0.5">
                <CheckSquare className="w-4 h-4" />
              </div>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-200 leading-relaxed">
                {rec}
              </p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
