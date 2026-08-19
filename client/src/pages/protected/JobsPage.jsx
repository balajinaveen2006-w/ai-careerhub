import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  MapPin,
  Briefcase,
  DollarSign,
  Bookmark,
  Sparkles,
  ArrowUpRight,
  Send,
  Filter,
  X,
} from 'lucide-react';
import { Card } from '../../components/common/Card';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { Skeleton } from '../../components/common/Skeleton';
import { EmptyState } from '../../components/common/EmptyState';
import { jobService } from '../../services/jobService';
import { applicationService } from '../../services/applicationService';
import { toast } from 'sonner';

export function JobsPage() {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [workplaceFilter, setWorkplaceFilter] = useState('All');
  const [experienceFilter, setExperienceFilter] = useState('All');
  const [savedJobs, setSavedJobs] = useState({});
  const [applyingId, setApplyingId] = useState(null);

  useEffect(() => {
    async function fetchJobs() {
      setLoading(true);
      try {
        const res = await jobService.getJobs({
          search: searchQuery,
          workplaceType: workplaceFilter,
          experienceLevel: experienceFilter,
        });
        setJobs(res.jobs || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    const timer = setTimeout(() => {
      fetchJobs();
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery, workplaceFilter, experienceFilter]);

  const handleSaveToggle = async (jobId) => {
    setSavedJobs(prev => ({ ...prev, [jobId]: !prev[jobId] }));
    const isNowSaved = !savedJobs[jobId];
    toast.success(isNowSaved ? 'Job saved to your bookmarks' : 'Job removed from bookmarks');
    await jobService.toggleSaveJob(jobId);
  };

  const handleQuickApply = async (job) => {
    setApplyingId(job._id);
    try {
      await applicationService.createApplication({
        company: job.company,
        jobTitle: job.title,
        status: 'Applied',
        salaryOffered: job.salaryRange?.max || 140000,
        appliedDate: new Date().toISOString().split('T')[0],
        notes: `Quick-applied via AI CareerHub. AI Match Score: ${job.matchPercentage}%`
      });
      toast.success(`Application sent to ${job.company}! Logged in your Kanban Board.`);
      setTimeout(() => {
        navigate('/applications');
      }, 1000);
    } catch (err) {
      toast.error('Failed to apply.');
    } finally {
      setApplyingId(null);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Job Discovery & Matches
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Browse open engineering roles ranked by your personalized AI resume match score.
          </p>
        </div>
      </div>

      {/* FILTER & SEARCH BAR */}
      <Card className="space-y-4 p-4 sm:p-6">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search Input */}
          <div className="flex-1">
            <Input
              icon={Search}
              placeholder="Search by job title, company, or tech stack (e.g. React, TypeScript)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Workplace Filter */}
          <div className="w-full md:w-48">
            <select
              value={workplaceFilter}
              onChange={(e) => setWorkplaceFilter(e.target.value)}
              className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-xl py-2 px-3 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-brand-500"
            >
              <option value="All">All Workplace Types</option>
              <option value="Remote">Remote</option>
              <option value="Hybrid">Hybrid</option>
              <option value="Onsite">Onsite</option>
            </select>
          </div>

          {/* Experience Filter */}
          <div className="w-full md:w-48">
            <select
              value={experienceFilter}
              onChange={(e) => setExperienceFilter(e.target.value)}
              className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-xl py-2 px-3 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-brand-500"
            >
              <option value="All">All Experience Levels</option>
              <option value="Entry">Entry Level</option>
              <option value="Mid">Mid Level</option>
              <option value="Senior">Senior Level</option>
            </select>
          </div>
        </div>
      </Card>

      {/* JOB LIST GRID */}
      {loading ? (
        <div className="space-y-4">
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-32 w-full" />
        </div>
      ) : jobs.length === 0 ? (
        <EmptyState
          title="No jobs found"
          description="Try broadening your search query or clearing your filter selections."
          actionLabel="Clear Filters"
          onAction={() => {
            setSearchQuery('');
            setWorkplaceFilter('All');
            setExperienceFilter('All');
          }}
        />
      ) : (
        <div className="space-y-4">
          {jobs.map((job) => (
            <Card key={job._id} hoverEffect className="p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                {/* Left job info */}
                <div className="space-y-2 max-w-2xl">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {job.title}
                    </h3>
                    <Badge variant="brand">{job.matchPercentage}% AI Match</Badge>
                    <Badge variant="neutral">{job.workplaceType}</Badge>
                  </div>

                  <p className="text-sm font-semibold text-brand-600 dark:text-brand-400">
                    {job.company}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" /> {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <DollarSign className="w-3.5 h-3.5" /> ${job.salaryRange.min.toLocaleString()} - ${job.salaryRange.max.toLocaleString()}
                    </span>
                    <span className="flex items-center gap-1">
                      <Briefcase className="w-3.5 h-3.5" /> {job.experienceLevel} Level
                    </span>
                  </div>

                  {/* Required skills tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {job.requiredSkills.map((skill, i) => (
                      <span
                        key={i}
                        className="text-[11px] px-2.5 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Action buttons */}
                <div className="flex items-center gap-2.5 self-end md:self-center">
                  <button
                    onClick={() => handleSaveToggle(job._id)}
                    className={`p-2.5 rounded-xl border transition-colors ${
                      savedJobs[job._id]
                        ? 'bg-amber-50 dark:bg-amber-950 border-amber-300 dark:border-amber-700 text-amber-600'
                        : 'border-slate-200 dark:border-slate-800 text-slate-400 hover:text-slate-600'
                    }`}
                    title={savedJobs[job._id] ? 'Unsave Job' : 'Save Job'}
                  >
                    <Bookmark className="w-4 h-4" />
                  </button>

                  <Button
                    onClick={() => handleQuickApply(job)}
                    variant="primary"
                    size="md"
                    icon={Send}
                    isLoading={applyingId === job._id}
                  >
                    Quick Apply
                  </Button>

                  <Link to={`/jobs/${job._id}`}>
                    <Button variant="outline" size="md" icon={ArrowUpRight}>
                      Details
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
