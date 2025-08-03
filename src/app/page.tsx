"use client";

import { useDashboard } from "@/features/dashboard/hook/useDashboard";
import MetricCard from "@/features/dashboard/components/MetricCard";
import MetricsChart from "@/features/dashboard/components/MetricsChart";
import ActivityFeed from "@/features/dashboard/components/ActivityFeed";

const Dashboard: React.FC = () => {
  const {
    overview,
    metrics,
    error,
    getCurrentMetricValues,
    getRecentActivities,
  } = useDashboard(true, 5000); // 5 seconds

  if (error) {
    <div className="flex items-center justify-center h-64">
      <div className="text-center">
        <div className="text-red-500 mb-2">
          <svg
            className="w-12 h-12 mx-auto"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.464 0L4.732 16.5c-.77.833.192 2.5 1.732 2.5z"
            />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-card-foreground mb-1">
          Error Loading Dashboard
        </h3>
        <p className="text-muted-foreground">{error}</p>
      </div>
    </div>;
  }

  const currentMetrics = getCurrentMetricValues();
  const recentActivities = getRecentActivities(6);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Servers"
          value={overview?.totalServers || 0}
          subtitle={`${overview?.activeServers || 0} active`}
          icon={
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2 4h.01M7 16h.01"
              />
            </svg>
          }
        />

        <MetricCard
          title="Storage Usage"
          value={`${currentMetrics.storage.toFixed(1)}%`}
          subtitle="Average across all servers"
          change={{
            value: 0.3,
            type: "increase",
          }}
          icon={
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"
              />
            </svg>
          }
        />

        <MetricCard
          title="CPU Usage"
          value={`${currentMetrics.cpu.toFixed(1)}%`}
          subtitle="Average across all servers"
          change={{
            value: 1.8,
            type: currentMetrics.cpu > 70 ? "increase" : "neutral",
          }}
          icon={
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"
              />
            </svg>
          }
        />

        <MetricCard
          title="Memory Usage"
          value={`${currentMetrics.memory.toFixed(1)}%`}
          subtitle="Average across all servers"
          change={{
            value: 0.9,
            type: "increase",
          }}
          icon={
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
              />
            </svg>
          }
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MetricsChart
          data={metrics?.cpu || []}
          title="CPU Usage Over Time"
          type="area"
          color="#3b82f6"
        />

        <MetricsChart
          data={metrics?.memory || []}
          title="Memory Usage Over Time"
          type="area"
          color="#10b981"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <MetricsChart
            data={metrics?.network || []}
            title="Network Traffic"
            type="line"
            height={350}
          />
        </div>

        <div>
          <ActivityFeed activities={recentActivities} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
