export interface UsagePoint {
  time: string;
  value: number;
}

export interface Performance {
  cpu?: number;
  memory?: number;
  iops?: number;
  latency?: number;
  packetLoss?: number;
  uptime?: number;
  readSpeed?: number;
  writeSpeed?: number;
}

export interface Resource {
  id: string;
  name: string;
  type: "database" | "network" | "storage";
  category: string;
  total: number;
  allocated: number;
  unit: string;
  status: "healthy" | "warning" | "critical";
  location: string;
  cost: number;
  performance: Performance;
  usageHistory: UsagePoint[];
  lastUpdated: string;
}

export interface ResourceAlert {
  id: string;
  resourceId: string;
  resourceName: string;
  type: "critical" | "warning" | "info";
  level: "high" | "medium" | "low";
  message: string;
  threshold: number;
  currentValue: number;
  timestamp: string;
  acknowledged: boolean;
}

export interface ResourceSummary {
  totalResources: number;
  healthyResources: number;
  warningResources: number;
  criticalResources: number;
  totalAlerts: number;
  utilizationByType: {
    database: number;
    network: number;
    storage: number;
  };
}

export interface ResourceData {
  resources: Resource[];
  alerts: ResourceAlert[];
  summary: ResourceSummary;
}

export interface AllocationRequest {
  resourceId: string;
  action: "allocate" | "deallocate";
  amount: number;
  unit: string;
}

export interface ResourceFilter {
  type: string;
  status: string;
  location: string;
  searchTerm: string;
}
