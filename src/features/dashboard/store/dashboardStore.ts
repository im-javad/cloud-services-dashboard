import { create } from "zustand";
import { DashboardStore } from "../types/dashboard.type";

export const useDashboardStore = create<DashboardStore>((set, get) => ({
  overview: null,
  metrics: null,
  activities: [],
  loading: false,
  error: null,

  setDashboardData: (data) =>
    set({
      overview: data.overview,
      metrics: data.metrics,
      activities: data.activities,
    }),

  setLoading: (loading) => set({ loading }),

  setError: (error) => set({ error }),

  updateMetrics: (metrics) =>
    set({
      metrics,
    }),
}));
