import { Resource, ResourceAlert, ResourceSummary } from "./resourceData.type";

export interface ResourceState {
  resources: Resource[];
  alerts: ResourceAlert[];
  summary: ResourceSummary | null;
  selectedResource: Resource | null;
  loading: boolean;
  error: string | null;
}

export interface ResourceActions {
  setResources: (resources: Resource[]) => void;
  setAlerts: (alerts: ResourceAlert[]) => void;
  setSummary: (summary: ResourceSummary) => void;
  setSelectedResource: (resource: Resource | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  updateResourceAllocation: (resourceId: string, newAllocated: number) => void;
  acknowledgeAlert: (alertId: string) => void;
  removeAlert: (alertId: string) => void;
  recalculateSummary: () => void;
  generateAlert: (resource: Resource, oldStatus: Resource["status"]) => void;
}

export type ResourceStore = ResourceState & ResourceActions;

export interface AlertPanelProps {
  alerts: ResourceAlert[];
  onAcknowledge: (alertId: string) => void;
  onDismiss: (alertId: string) => void;
}

export interface ResourceCardProps {
  resource: Resource;
  onSelect: (resource: Resource) => void;
  onAllocate: (resourceId: string) => void;
  onDeallocate: (resourceId: string) => void;
}


export interface ResourceChartProps {
    resource: Resource;
    type?: "line" | "area";
    height?: number;
    showGrid?: boolean;
  }
  