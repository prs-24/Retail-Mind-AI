import {
  ResponsiveContainer, LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from 'recharts';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import {
  useQueryVolume, useDocumentTypeDistribution, useEmbeddingDistribution,
  useTopSources, useLatencyTrend, useAccuracyTrend,
} from '@/hooks/useAnalytics';
import { formatCompactNumber, formatPercent } from '@/utils/formatters';

const AXIS_STYLE = { fontSize: 11, fill: '#94A3B8' };
const TOOLTIP_STYLE = { fontSize: 12, borderRadius: 8, border: '1px solid #E2E8F0' };

export function Analytics() {
  const { data: queryVolume } = useQueryVolume();
  const { data: docTypes } = useDocumentTypeDistribution();
  const { data: embeddings } = useEmbeddingDistribution();
  const { data: topSources } = useTopSources();
  const { data: latency } = useLatencyTrend();
  const { data: accuracy } = useAccuracyTrend();

  return (
    <div className="space-y-6 p-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Query volume &amp; unique users</CardTitle></CardHeader>
          <CardContent className="pt-2">
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={queryVolume ?? []} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="date" tick={AXIS_STYLE} axisLine={false} tickLine={false} />
                <YAxis tick={AXIS_STYLE} axisLine={false} tickLine={false} width={40} />
                <Tooltip contentStyle={TOOLTIP_STYLE} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Line type="monotone" dataKey="queries" name="Queries" stroke="#2563EB" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="uniqueUsers" name="Unique users" stroke="#16A34A" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Document type distribution</CardTitle></CardHeader>
          <CardContent className="flex items-center gap-6 pt-2">
            <ResponsiveContainer width="55%" height={220}>
              <PieChart>
                <Pie data={docTypes ?? []} dataKey="count" nameKey="type" innerRadius={52} outerRadius={80} paddingAngle={2}>
                  {(docTypes ?? []).map((slice) => (
                    <Cell key={slice.type} fill={slice.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={TOOLTIP_STYLE} formatter={(v: number) => formatCompactNumber(v)} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2">
              {docTypes?.map((slice) => (
                <div key={slice.type} className="flex items-center gap-2 text-xs">
                  <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: slice.color }} />
                  <span className="text-slate-600">{slice.type}</span>
                  <span className="text-slate-400">{formatCompactNumber(slice.count)}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Embedding similarity distribution</CardTitle></CardHeader>
          <CardContent className="pt-2">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={embeddings ?? []} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="bucket" tick={AXIS_STYLE} axisLine={false} tickLine={false} />
                <YAxis tick={AXIS_STYLE} axisLine={false} tickLine={false} width={40} />
                <Tooltip contentStyle={TOOLTIP_STYLE} />
                <Bar dataKey="count" fill="#2563EB" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Top knowledge sources</CardTitle></CardHeader>
          <CardContent className="space-y-3 pt-2">
            {topSources?.map((source) => (
              <div key={source.name} className="flex items-center justify-between text-sm">
                <span className="truncate text-slate-700">{source.name}</span>
                <div className="flex shrink-0 items-center gap-3 text-xs text-slate-400">
                  <span>{formatCompactNumber(source.hits)} hits</span>
                  <span className="font-medium text-success">{formatPercent(source.accuracy)}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Average latency (p50 / p95)</CardTitle></CardHeader>
          <CardContent className="pt-2">
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={latency ?? []} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="date" tick={AXIS_STYLE} axisLine={false} tickLine={false} />
                <YAxis tick={AXIS_STYLE} axisLine={false} tickLine={false} width={44} />
                <Tooltip contentStyle={TOOLTIP_STYLE} formatter={(v: number) => `${v} ms`} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Line type="monotone" dataKey="p50" name="p50" stroke="#2563EB" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="p95" name="p95" stroke="#F59E0B" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Retrieval accuracy trend</CardTitle></CardHeader>
          <CardContent className="pt-2">
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={accuracy ?? []} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="date" tick={AXIS_STYLE} axisLine={false} tickLine={false} />
                <YAxis domain={[85, 100]} tick={AXIS_STYLE} axisLine={false} tickLine={false} width={36} />
                <Tooltip contentStyle={TOOLTIP_STYLE} formatter={(v: number) => formatPercent(v)} />
                <Line type="monotone" dataKey="accuracy" name="Accuracy" stroke="#16A34A" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
