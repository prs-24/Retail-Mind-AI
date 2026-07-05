import * as Icons from 'lucide-react';
import { ArrowDown, ArrowUp } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/utils/cn';
import type { StatCardData } from '@/types';

export function StatCard({ data }: { data: StatCardData }) {
  const Icon = (Icons[data.icon as keyof typeof Icons] ?? Icons.Activity) as React.ComponentType<{ className?: string }>;
  const isUp = data.deltaDirection === 'up';
  const isDown = data.deltaDirection === 'down';

  return (
    <Card>
      <CardContent className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500">{data.label}</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900 tracking-tight">{data.value}</p>
          {data.delta && (
            <div
              className={cn(
                'mt-2 inline-flex items-center gap-1 text-xs font-medium',
                isUp && 'text-success',
                isDown && 'text-danger',
                !isUp && !isDown && 'text-slate-500'
              )}
            >
              {isUp && <ArrowUp className="h-3 w-3" />}
              {isDown && <ArrowDown className="h-3 w-3" />}
              <span>{data.delta}</span>
              <span className="text-slate-400 font-normal">vs last period</span>
            </div>
          )}
        </div>
        <div className="rounded-md bg-primary-50 p-2">
          <Icon className="h-4 w-4 text-primary" />
        </div>
      </CardContent>
    </Card>
  );
}
