import {
  Activity,
  DashboardData,
  DashboardMetrics,
  DashboardOverview,
} from "./dashboardData.type";

export interface DashboardState {
  overview: DashboardOverview | null;
  metrics: DashboardMetrics | null;
  activities: Activity[];
  loading: boolean;
  error: string | null;
}

export interface DashboardActions {
  setDashboardData: (data: DashboardData) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  updateMetrics: (metrics: DashboardMetrics) => void;
}

export type DashboardStore = DashboardState & DashboardActions;
