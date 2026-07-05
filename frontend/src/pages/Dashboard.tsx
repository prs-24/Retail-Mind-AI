import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Activity, Search, Upload, FileWarning, UserPlus, ArrowUpRight } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatCard } from '@/components/shared/StatCard';
import { LoadingSkeletonRows } from '@/components/shared/LoadingSkeletonRows';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { formatRelativeTime } from '@/utils/formatters';
import { useDashboardStats, useRecentActivity, useSystemHealth, useLatestSearches } from '@/hooks/useDashboardData';
import { useQueryVolume } from '@/hooks/useAnalytics';
import { useDocuments } from '@/hooks/useDocuments';
import { Link } from 'react-router-dom';
import type { ActivityItem } from '@/types';

const ACTIVITY_ICON: Record<ActivityItem['type'], typeof Search> = {
  query: Search,
  upload: Upload,
  system: Activity,
  user: UserPlus,
};

const HEALTH_DOT: Record<string, string> = {
  operational: 'bg-success',
  degraded: 'bg-warning',
  down: 'bg-danger',
};

export function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useDashboardStats();
  const { data: activity, isLoading: activityLoading } = useRecentActivity();
  const { data: health } = useSystemHealth();
  const { data: searches } = useLatestSearches();
  const { data: volume } = useQueryVolume();
  const { data: documents } = useDocuments();

  const recentUploads = documents?.slice(0, 5) ?? [];

  return (
    <div className="space-y-6 p-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {statsLoading || !stats
          ? Array.from({ length: 5 }).map((_, i) => <Card key={i} className="h-[104px] animate-pulse" />)
          : stats.map((stat) => <StatCard key={stat.id} data={stat} />)}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Query volume — last 7 days</CardTitle>
          </CardHeader>
          <CardContent className="pt-2">
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={volume ?? []} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="queryFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563EB" stopOpacity={0.16} />
                    <stop offset="100%" stopColor="#2563EB" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} width={40} />
                <Tooltip
                  contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #E2E8F0' }}
                  labelStyle={{ color: '#0F172A', fontWeight: 600 }}
                />
                <Area type="monotone" dataKey="queries" stroke="#2563EB" strokeWidth={2} fill="url(#queryFill)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>System health</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 pt-2">
            {health?.map((metric) => (
              <div key={metric.id} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <span className={`h-1.5 w-1.5 rounded-full ${HEALTH_DOT[metric.status]}`} />
                  <span className="text-slate-700">{metric.name}</span>
                </div>
                <span className="text-xs text-slate-400">{metric.uptime}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent activity</CardTitle>
          </CardHeader>
          {activityLoading || !activity ? (
            <LoadingSkeletonRows rows={5} />
          ) : (
            <div>
              {activity.map((item) => {
                const Icon = ACTIVITY_ICON[item.type];
                return (
                  <div key={item.id} className="flex items-center gap-3 px-5 py-3 border-b border-border last:border-b-0">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-slate-100">
                      <Icon className="h-3.5 w-3.5 text-slate-500" />
                    </div>
                    <p className="flex-1 text-sm text-slate-700 truncate">
                      <span className="font-medium text-slate-900">{item.actor}</span> {item.action}{' '}
                      <span className="text-slate-500">{item.target}</span>
                    </p>
                    <span className="shrink-0 text-xs text-slate-400">{formatRelativeTime(item.timestamp)}</span>
                  </div>
                );
              })}
            </div>
          )}
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick actions</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-2 pt-2">
            <Button variant="secondary" size="sm" asChild className="justify-start">
              <Link to="/knowledge-base"><Upload className="h-3.5 w-3.5" /> Upload docs</Link>
            </Button>
            <Button variant="secondary" size="sm" asChild className="justify-start">
              <Link to="/chat"><Search className="h-3.5 w-3.5" /> New query</Link>
            </Button>
            <Button variant="secondary" size="sm" asChild className="justify-start">
              <Link to="/analytics"><ArrowUpRight className="h-3.5 w-3.5" /> View analytics</Link>
            </Button>
            <Button variant="secondary" size="sm" asChild className="justify-start">
              <Link to="/settings"><FileWarning className="h-3.5 w-3.5" /> Review failed docs</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent uploads</CardTitle>
          </CardHeader>
          <div>
            {recentUploads.map((doc) => (
              <div key={doc.id} className="flex items-center justify-between px-5 py-3 border-b border-border last:border-b-0 text-sm">
                <span className="truncate text-slate-700">{doc.name}</span>
                <StatusBadge status={doc.status} />
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Latest searches</CardTitle>
          </CardHeader>
          <div>
            {searches?.map((search) => (
              <div key={search.id} className="flex items-center justify-between gap-3 px-5 py-3 border-b border-border last:border-b-0 text-sm">
                <span className="truncate text-slate-700">{search.query}</span>
                <span className="shrink-0 text-xs text-slate-400">{search.user}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
