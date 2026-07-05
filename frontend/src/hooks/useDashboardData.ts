import { useQuery } from '@tanstack/react-query';
import { statsService } from '@/services/statsService';

export function useDashboardStats() {
  return useQuery({ queryKey: ['dashboard-stats'], queryFn: statsService.getDashboardStats });
}

export function useRecentActivity() {
  return useQuery({ queryKey: ['recent-activity'], queryFn: statsService.getRecentActivity });
}

export function useSystemHealth() {
  return useQuery({ queryKey: ['system-health'], queryFn: statsService.getSystemHealth });
}

export function useLatestSearches() {
  return useQuery({ queryKey: ['latest-searches'], queryFn: statsService.getLatestSearches });
}
