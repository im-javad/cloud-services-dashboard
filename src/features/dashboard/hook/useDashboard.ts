import { useEffect, useCallback, useRef } from "react";
import { useDashboardStore } from "../store/dashboardStore";
import { dashboardApi } from "../services/dahsboardApi";

export const useDashboard = (
  autoRefresh: boolean = false,
  refreshInterval: number = 30000
) => {
  const {
    overview,
    metrics,
    activities,
    error,
    setDashboardData,
    setLoading,
    setError,
    updateMetrics,
  } = useDashboardStore();

  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Fetch dashboard data
  const fetchDashboardData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await dashboardApi.getDashboardData();

      if (response.success && response.data) {
        setDashboardData(response.data);
      } else {
        setError(response.error || "Failed to fetch dashboard data");
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }, [setDashboardData, setLoading, setError]);

  // Simulate real-time metrics update
  const simulateRealTimeUpdate = useCallback(() => {
    if (!metrics) return;

    const currentTime = new Date().toLocaleTimeString("en-US", {
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
    });

    const newMetrics = {
      ...metrics,
      cpu: [
        ...metrics.cpu.slice(1),
        {
          time: currentTime,
          value: Math.round((Math.random() * 40 + 30) * 10) / 10, // 30-70 range
        },
      ],
      memory: [
        ...metrics.memory.slice(1),
        {
          time: currentTime,
          value: Math.round((Math.random() * 40 + 40) * 10) / 10, // 40-80 range
        },
      ],
      storage: [
        ...metrics.storage.slice(1),
        {
          time: currentTime,
          value:
            Math.round(
              (metrics.storage[metrics.storage.length - 1].value +
                Math.random() * 2 -
                1) *
                10
            ) / 10,
        },
      ],
      network: [
        ...metrics.network.slice(1),
        {
          time: currentTime,
          in: Math.round(Math.random() * 2000 + 1000),
          out: Math.round(Math.random() * 3000 + 2000),
        },
      ],
    };

    updateMetrics(newMetrics);
  }, [metrics, updateMetrics]);

  // Setup auto-refresh
  useEffect(() => {
    if (autoRefresh && refreshInterval > 0) {
      intervalRef.current = setInterval(() => {
        simulateRealTimeUpdate();
      }, refreshInterval);

      return () => {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
        }
      };
    }
  }, [autoRefresh, refreshInterval, simulateRealTimeUpdate]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  // Auto-fetch on mount
  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  const getCurrentMetricValues = useCallback(() => {
    if (!metrics) return { cpu: 0, memory: 0, storage: 0 };

    return {
      cpu: metrics.cpu[metrics.cpu.length - 1]?.value || 0,
      memory: metrics.memory[metrics.memory.length - 1]?.value || 0,
      storage: metrics.storage[metrics.storage.length - 1]?.value || 0,
    };
  }, [metrics]);

  const getRecentActivities = useCallback(
    (limit: number = 5) => {
      return activities.slice(0, limit);
    },
    [activities]
  );

  return {
    overview,
    metrics,
    error,
    getCurrentMetricValues,
    getRecentActivities,
  };
};
