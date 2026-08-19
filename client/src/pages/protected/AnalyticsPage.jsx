import React, { useState, useEffect } from 'react';
import { BarChart3, TrendingUp, Award, Video, AlertCircle, FileText, PieChart } from 'lucide-react';
import { Card, CardHeader, CardTitle } from '../../components/common/Card';
import { Skeleton } from '../../components/common/Skeleton';
import { analyticsService } from '../../services/analyticsService';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart as RePieChart,
  Pie,
  Cell,
  CartesianGrid,
} from 'recharts';

const COLORS = ['#0c93e7', '#a855f7', '#f59e0b', '#10b981', '#f43f5e'];

export function AnalyticsPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadAnalytics() {
      try {
        const res = await analyticsService.getOverview();
        setData(res);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadAnalytics();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-24 w-full" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Skeleton className="h-64" />
          <Skeleton className="h-64" />
        </div>
      </div>
    );
  }

  const { kpis, funnelData, weeklyActivity, topRoles, skillGapsFrequency } = data;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          Career Growth & Pipeline Analytics
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Measure application response velocity, interview conversion rates, and target skill trends.
        </p>
      </div>

      {/* KPI METRICS STRIP */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card hoverEffect>
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">
            Total Applications
          </div>
          <div className="text-3xl font-extrabold text-slate-900 dark:text-white mt-2">
            {kpis.totalApplications}
          </div>
          <p className="text-xs text-brand-600 font-medium mt-1">Active Hunt Phase</p>
        </Card>

        <Card hoverEffect>
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">
            Interview Rate
          </div>
          <div className="text-3xl font-extrabold text-amber-500 mt-2">
            {kpis.interviewRate}%
          </div>
          <p className="text-xs text-slate-500 mt-1">{kpis.interviews} Tech Interviews</p>
        </Card>

        <Card hoverEffect>
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">
            Offer Success Rate
          </div>
          <div className="text-3xl font-extrabold text-emerald-500 mt-2">
            {kpis.successRate}%
          </div>
          <p className="text-xs text-emerald-600 font-medium mt-1">{kpis.offers} Final Offers</p>
        </Card>

        <Card hoverEffect>
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">
            Avg Response Time
          </div>
          <div className="text-3xl font-extrabold text-slate-900 dark:text-white mt-2">
            {kpis.avgResponseDays} Days
          </div>
          <p className="text-xs text-slate-500 mt-1">Recruiter Callback</p>
        </Card>
      </div>

      {/* CHARTS GRID 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Application Funnel */}
        <Card>
          <CardHeader>
            <CardTitle>Application Conversion Funnel</CardTitle>
          </CardHeader>
          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={funnelData} layout="vertical">
                <XAxis type="number" stroke="#94a3b8" fontSize={12} />
                <YAxis dataKey="stage" type="category" stroke="#94a3b8" fontSize={12} width={80} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    border: 'none',
                    borderRadius: '0.75rem',
                    color: '#fff',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="count" fill="#0c93e7" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Weekly Activity Velocity */}
        <Card>
          <CardHeader>
            <CardTitle>Weekly Application & Interview Velocity</CardTitle>
          </CardHeader>
          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyActivity}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis dataKey="week" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    border: 'none',
                    borderRadius: '0.75rem',
                    color: '#fff',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="applications" name="Applications" fill="#0c93e7" radius={[4, 4, 0, 0]} />
                <Bar dataKey="interviews" name="Interviews" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* CHARTS GRID 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Target Roles Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Target Role Distribution</CardTitle>
          </CardHeader>
          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <RePieChart>
                <Pie data={topRoles} cx="50%" cy="50%" outerRadius={80} dataKey="count" label={(entry) => entry.role}>
                  {topRoles.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </RePieChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Missing Skill Gaps Frequency */}
        <Card>
          <CardHeader>
            <CardTitle>Most Frequent Skill Gaps</CardTitle>
          </CardHeader>
          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={skillGapsFrequency} layout="vertical">
                <XAxis type="number" stroke="#94a3b8" fontSize={12} />
                <YAxis dataKey="skill" type="category" stroke="#94a3b8" fontSize={10} width={130} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    border: 'none',
                    borderRadius: '0.75rem',
                    color: '#fff',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="frequency" name="Matches Needed" fill="#f43f5e" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
}
