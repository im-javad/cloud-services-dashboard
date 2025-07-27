import { MetricPoint, NetworkMetric } from "./dashboardData.type";

export interface MetricsChartProps {
    data: MetricPoint[] | NetworkMetric[];
    title: string;
    type: "line" | "area";
    color?: string;
    dataKey?: string;
    height?: number;
  }
  