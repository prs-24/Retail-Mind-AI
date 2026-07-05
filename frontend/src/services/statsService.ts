import type { StatCardData, ActivityItem, SystemHealthMetric } from '@/types';
import { simulateLatency } from './apiClient';
import { DASHBOARD_STATS, RECENT_ACTIVITY, SYSTEM_HEALTH, LATEST_SEARCHES } from '@/constants/mockData';

/**
 * Dashboard stats service.
 * Real endpoint: GET /api/stats
 */
export const statsService = {
  async getDashboardStats(): Promise<StatCardData[]> {
    return simulateLatency(DASHBOARD_STATS, 250);
  },

  async getRecentActivity(): Promise<ActivityItem[]> {
    return simulateLatency(RECENT_ACTIVITY, 250);
  },

  async getSystemHealth(): Promise<SystemHealthMetric[]> {
    return simulateLatency(SYSTEM_HEALTH, 250);
  },

  async getLatestSearches() {
    return simulateLatency(LATEST_SEARCHES, 250);
  },
};
