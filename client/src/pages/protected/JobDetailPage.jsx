import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Briefcase,
  MapPin,
  DollarSign,
  Calendar,
  Sparkles,
  ArrowLeft,
  Bookmark,
  ExternalLink,
  CheckCircle2,
  Share2,
} from 'lucide-react';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { Skeleton } from '../../components/common/Skeleton';
import { jobService } from '../../services/jobService';
import { applicationService } from '../../services/applicationService';
import { toast } from 'sonner';

export function JobDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSaved, setIsSaved] = useState(false);
  const [applying, setApplying] = useState(false);

  useEffect(() => {
    async function loadJob() {
      try {
        const data = await jobService.getJobById(id);
        setJob(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadJob();
  }, [id]);

  const handleSaveToggle = async () => {
    setIsSaved(!isSaved);
    toast.success(isSaved ? 'Removed from saved jobs' : 'Job saved to bookmarks');
    await jobService.toggleSaveJob(id);
  };

  const handleAnalyzeMatch = () => {
    navigate('/job-matcher', { state: { jobDescription: job?.description } });
  };

  const handleApplyNow = async () => {
    setApplying(true);
    try {
      await applicationService.createApplication({
        company: job.company,
        jobTitle: job.title,
        status: 'Applied',
        salaryOffered: job.salaryRange?.max || 140000,
        appliedDate: new Date().toISOString().split('T')[0],
        jobUrl: window.location.href,
        notes: `Applied via AI CareerHub. AI Match Score: ${job.matchPercentage}%`
      });
      toast.success(`Application submitted! Logged in your Kanban Application Tracker.`);
      setTimeout(() => {
        navigate('/applications');
      }, 1000);
    } catch (err) {
      toast.error('Failed to submit application.');
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-40 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (!job) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-500">Job posting not found.</p>
        <Link to="/jobs">
          <Button variant="outline" className="mt-4">
            Back to Jobs
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Back button */}
      <div>
        <Link
          to="/jobs"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Job List
        </Link>
      </div>

      {/* Main Job Banner Card */}
      <Card className="p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                {job.title}
              </h1>
              <Badge variant="brand">{job.matchPercentage}% Match Score</Badge>
            </div>

            <p className="text-base font-bold text-brand-600 dark:text-brand-400">
              {job.company}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-500 dark:text-slate-400 pt-1">
              <span className="flex items-center gap-1">
                <MapPin className="w-4 h-4 text-slate-400" /> {job.location}
              </span>
              <span className="flex items-center gap-1">
                <DollarSign className="w-4 h-4 text-slate-400" /> ${job.salaryRange.min.toLocaleString()} - ${job.salaryRange.max.toLocaleString()}
              </span>
              <span className="flex items-center gap-1">
                <Briefcase className="w-4 h-4 text-slate-400" /> {job.experienceLevel} ({job.workplaceType})
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleSaveToggle}
              className={`p-3 rounded-xl border transition-colors ${
                isSaved
                  ? 'bg-amber-50 dark:bg-amber-950 border-amber-300 dark:border-amber-700 text-amber-600'
                  : 'border-slate-200 dark:border-slate-800 text-slate-400 hover:text-slate-600'
              }`}
              title={isSaved ? 'Unsave Job' : 'Save Job'}
            >
              <Bookmark className="w-5 h-5" />
            </button>
            <Button onClick={handleAnalyzeMatch} variant="outline" size="md" icon={Sparkles}>
              Analyze My Match
            </Button>
            <Button onClick={handleApplyNow} variant="primary" size="md" icon={ExternalLink} isLoading={applying}>
              Apply Now
            </Button>
          </div>
        </div>

        {/* Required Skills list */}
        <div className="space-y-2">
          <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            Required Technical Skills
          </h3>
          <div className="flex flex-wrap gap-2">
            {job.requiredSkills.map((s, i) => (
              <Badge key={i} variant="brand">
                {s}
              </Badge>
            ))}
          </div>
        </div>

        {/* Full Description */}
        <div className="space-y-3 pt-2">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">Job Overview</h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {job.description}
          </p>
        </div>

        {/* Responsibilities */}
        {job.responsibilities && (
          <div className="space-y-3 pt-2">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Responsibilities</h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {job.responsibilities.map((r, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Benefits */}
        {job.benefits && (
          <div className="space-y-3 pt-2">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Perks & Benefits</h3>
            <div className="flex flex-wrap gap-2">
              {job.benefits.map((b, i) => (
                <Badge key={i} variant="neutral">
                  {b}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
