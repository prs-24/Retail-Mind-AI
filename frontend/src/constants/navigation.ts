import type { NavItem } from '@/types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', path: '/', icon: 'LayoutDashboard' },
  { label: 'Enterprise Chat', path: '/chat', icon: 'MessageSquare' },
  { label: 'Knowledge Base', path: '/knowledge-base', icon: 'Database' },
  { label: 'Analytics', path: '/analytics', icon: 'BarChart3' },
  { label: 'Documents', path: '/documents', icon: 'FileText' },
  { label: 'Settings', path: '/settings', icon: 'Settings' },
];
