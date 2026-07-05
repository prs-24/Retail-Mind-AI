export interface StatCardData {
  id: string;
  label: string;
  value: string;
  delta?: string;
  deltaDirection?: 'up' | 'down' | 'neutral';
  icon: string;
}

export interface ActivityItem {
  id: string;
  actor: string;
  action: string;
  target: string;
  timestamp: string;
  type: 'query' | 'upload' | 'system' | 'user';
}

export interface SystemHealthMetric {
  id: string;
  name: string;
  status: 'operational' | 'degraded' | 'down';
  uptime: string;
}

export interface NavItem {
  label: string;
  path: string;
  icon: string;
}
