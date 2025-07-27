export interface DashboardOverview {
  totalServers: number;
  activeServers: number;
  inactiveServers: number;
  maintenanceServers: number;
  errorServers: number;
  totalCpu: number;
  totalMemory: number;
  totalStorage: number;
  totalUptime: number;
}

export interface MetricPoint {
  time: string;
  value: number;
}

export interface NetworkMetric {
  time: string;
  in: number;
  out: number;
}

export interface DashboardMetrics {
  cpu: MetricPoint[];
  memory: MetricPoint[];
  storage: MetricPoint[];
  network: NetworkMetric[];
}

export interface Activity {
  id: string;
  type:
    | "server_start"
    | "alert"
    | "maintenance"
    | "backup"
    | "deployment"
    | "security_scan";
  serverId: string;
  serverName: string;
  timestamp: string;
  description: string;
}

export interface Region {
  name: string;
  servers: number;
  status: "healthy" | "warning" | "error" | "maintenance";
}

export interface DashboardData {
  overview: DashboardOverview;
  metrics: DashboardMetrics;
  activities: Activity[];
  regions: Region[];
}
