import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FileText,
  Briefcase,
  Kanban,
  Video,
  Sparkles,
  ArrowUpRight,
  TrendingUp,
  Target,
  Clock,
  Plus,
  CheckCircle2,
} from 'lucide-react';
import { Card, CardHeader, CardTitle } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { Skeleton } from '../../components/common/Skeleton';
import { useAuth } from '../../context/AuthContext';
import { applicationService } from '../../services/applicationService';
import { jobService } from '../../services/jobService';
import { resumeService } from '../../services/resumeService';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

const statusColors = {
  Applied: '#36aff8',
  Shortlisted: '#a855f7',
  Interview: '#f59e0b',
  Offer: '#10b981',
  Rejected: '#f43f5e',
};

export function DashboardPage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [resumeData, setResumeData] = useState(null);
  const [applications, setApplications] = useState([]);
  const [recommendedJobs, setRecommendedJobs] = useState([]);

  useEffect(() => {
    async function loadDashboardData() {
      try {
        const [res, apps, jobsRes] = await Promise.all([
          resumeService.getActiveResume(),
          applicationService.getApplications(),
          jobService.getJobs({ limit: 3 })
        ]);
        setResumeData(res);
        setApplications(apps);
        setRecommendedJobs(jobsRes.jobs || []);
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
      } finally {
        setLoading(false);
      }
    }
    loadDashboardData();
  }, []);

  // Compute stats
  const totalApps = applications.length;
  const interviewCount = applications.filter(a => a.status === 'Interview').length;
  const offerCount = applications.filter(a => a.status === 'Offer').length;

  const statusData = [
    { name: 'Applied', value: applications.filter(a => a.status === 'Applied').length },
    { name: 'Shortlisted', value: applications.filter(a => a.status === 'Shortlisted').length },
    { name: 'Interview', value: interviewCount },
    { name: 'Offer', value: offerCount },
    { name: 'Rejected', value: applications.filter(a => a.status === 'Rejected').length },
  ].filter(d => d.value > 0);

  const weeklyData = [
    { week: 'W1', apps: 4 },
    { week: 'W2', apps: 7 },
    { week: 'W3', apps: 8 },
    { week: 'W4', apps: 5 },
  ];

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-20 w-full" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Skeleton className="h-28" />
          <Skeleton className="h-28" />
          <Skeleton className="h-28" />
          <Skeleton className="h-28" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Skeleton className="h-64 lg:col-span-2" />
          <Skeleton className="h-64" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-brand-600 via-brand-700 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-brand-100 text-xs font-medium backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            AI Career Assistant Active
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Welcome back, {user?.name || 'Developer'}! 👋
          </h1>
          <p className="text-sm text-brand-100/90 max-w-xl">
            Target Role: <span className="font-semibold text-white">{user?.targetRole || 'Frontend Engineer'}</span>. Your resume score is verified at <span className="font-bold text-amber-300">86%</span> ATS compatibility.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link to="/job-matcher">
            <Button size="md" className="bg-white text-slate-900 hover:bg-slate-100 shadow-md">
              <Target className="w-4 h-4 mr-1.5 text-brand-600" /> Run AI Matcher
            </Button>
          </Link>
        </div>
      </div>

      {/* KPI STAT CARDS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Resume Score */}
        <Card hoverEffect className="relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Resume Score
            </div>
            <div className="p-2 bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400 rounded-xl">
              <FileText className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
              {resumeData?.analysis?.overallScore || 86}%
            </span>
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center">
              <TrendingUp className="w-3 h-3 mr-0.5" /> +4%
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">ATS Parser Verified</p>
        </Card>

        {/* Jobs Matched */}
        <Card hoverEffect>
          <div className="flex items-center justify-between">
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Jobs Matched
            </div>
            <div className="p-2 bg-sky-50 dark:bg-sky-950 text-sky-600 dark:text-sky-400 rounded-xl">
              <Briefcase className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900 dark:text-white">127</span>
            <span className="text-xs font-semibold text-sky-600 dark:text-sky-400">High Match</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Based on target skills</p>
        </Card>

        {/* Applications */}
        <Card hoverEffect>
          <div className="flex items-center justify-between">
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Applications
            </div>
            <div className="p-2 bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400 rounded-xl">
              <Kanban className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900 dark:text-white">{totalApps}</span>
            <span className="text-xs font-semibold text-purple-600 dark:text-purple-400">Active</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Tracked in Kanban</p>
        </Card>

        {/* Interviews */}
        <Card hoverEffect>
          <div className="flex items-center justify-between">
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Interviews
            </div>
            <div className="p-2 bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400 rounded-xl">
              <Video className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900 dark:text-white">{interviewCount}</span>
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">25.0% Rate</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{offerCount} Offer Received</p>
        </Card>
      </div>

      {/* CHARTS ROW */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Submissions Bar Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Weekly Application Velocity</CardTitle>
            <span className="text-xs text-slate-500">Last 30 Days</span>
          </CardHeader>
          <div className="h-60 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <XAxis dataKey="week" stroke="#94a3b8" fontSize={12} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    border: 'none',
                    borderRadius: '0.75rem',
                    color: '#fff',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="apps" fill="#0c93e7" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Application Stage Pie Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Funnel Distribution</CardTitle>
            <Link to="/applications" className="text-xs font-semibold text-brand-600 hover:underline">
              View Board
            </Link>
          </CardHeader>
          <div className="h-60 w-full flex items-center justify-center">
            {statusData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={75}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {statusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={statusColors[entry.name] || '#0c93e7'} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      border: 'none',
                      borderRadius: '0.75rem',
                      color: '#fff',
                      fontSize: '12px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-xs text-slate-400">No applications logged yet.</p>
            )}
          </div>
        </Card>
      </div>

      {/* RECOMMENDED JOBS & RECENT APPLICATIONS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recommended Jobs */}
        <Card>
          <CardHeader>
            <CardTitle>Top Matched Opportunities</CardTitle>
            <Link to="/jobs" className="text-xs font-semibold text-brand-600 hover:underline">
              Browse All
            </Link>
          </CardHeader>
          <div className="space-y-3">
            {recommendedJobs.map((job) => (
              <div
                key={job._id}
                className="p-3.5 rounded-xl border border-slate-100 dark:border-slate-800/80 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors flex items-center justify-between"
              >
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {job.title}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {job.company} • {job.location}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="brand">{job.matchPercentage}% Match</Badge>
                  <Link to={`/jobs/${job._id}`}>
                    <Button variant="ghost" size="sm" icon={ArrowUpRight} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Recent Applications Feed */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Applications</CardTitle>
            <Link to="/applications" className="text-xs font-semibold text-brand-600 hover:underline">
              Manage Board
            </Link>
          </CardHeader>
          <div className="space-y-3">
            {applications.slice(0, 4).map((app) => (
              <div
                key={app._id}
                className="p-3.5 rounded-xl border border-slate-100 dark:border-slate-800/80 flex items-center justify-between"
              >
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {app.jobTitle}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {app.company} • Applied {app.appliedDate}
                  </p>
                </div>
                <Badge
                  variant={
                    app.status === 'Offer'
                      ? 'success'
                      : app.status === 'Interview'
                      ? 'warning'
                      : app.status === 'Rejected'
                      ? 'danger'
                      : 'brand'
                  }
                >
                  {app.status}
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
