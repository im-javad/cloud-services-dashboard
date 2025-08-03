import { create } from "zustand";
import { ResourceStore } from "../types/resource.type";
import {
  Resource,
  ResourceAlert,
  ResourceSummary,
} from "../types/resourceData.type";

export const useResourceStore = create<ResourceStore>((set, get) => ({
  resources: [],
  alerts: [],
  summary: null,
  selectedResource: null,
  loading: false,
  error: null,

  setResources: (resources) => {
    set({ resources });
    get().recalculateSummary();
  },

  setAlerts: (alerts) => set({ alerts }),

  setSummary: (summary) => set({ summary }),

  setSelectedResource: (resource) => set({ selectedResource: resource }),

  setLoading: (loading) => set({ loading }),

  setError: (error) => set({ error }),

  recalculateSummary: () => {
    const { resources, alerts } = get();

    const totalResources = resources.length;
    const healthyResources = resources.filter(
      (r) => r.status === "healthy"
    ).length;
    const warningResources = resources.filter(
      (r) => r.status === "warning"
    ).length;
    const criticalResources = resources.filter(
      (r) => r.status === "critical"
    ).length;
    const totalAlerts = alerts.filter((a) => !a.acknowledged).length;

    const utilizationByType = {
      database: 0,
      network: 0,
      storage: 0,
    };

    const typeGroups = {
      database: resources.filter((r) => r.type === "database"),
      network: resources.filter((r) => r.type === "network"),
      storage: resources.filter((r) => r.type === "storage"),
    };

    Object.keys(typeGroups).forEach((type) => {
      const resourcesOfType = typeGroups[type as keyof typeof typeGroups];
      if (resourcesOfType.length > 0) {
        const totalUtilization = resourcesOfType.reduce((sum, resource) => {
          return sum + (resource.allocated / resource.total) * 100;
        }, 0);
        utilizationByType[type as keyof typeof utilizationByType] =
          totalUtilization / resourcesOfType.length;
      }
    });

    const summary: ResourceSummary = {
      totalResources,
      healthyResources,
      warningResources,
      criticalResources,
      totalAlerts,
      utilizationByType,
    };

    set({ summary });
  },

  generateAlert: (resource, oldStatus) => {
    if (resource.status === "critical" && oldStatus !== "critical") {
      const { alerts } = get();
      const usagePercentage = (resource.allocated / resource.total) * 100;
      const newAlert: ResourceAlert = {
        id: `alert-${resource.id}-${Date.now()}`,
        type: "critical",
        resourceId: resource.id,
        resourceName: resource.name,
        level: "high",
        message: `Critical resource usage detected! ${
          resource.name
        } is at ${usagePercentage.toFixed(1)}% capacity.`,
        threshold: 90,
        currentValue: usagePercentage,
        timestamp: new Date().toISOString(),
        acknowledged: false,
      };
      set({ alerts: [...alerts, newAlert] });
      get().recalculateSummary();
    } else if (
      resource.status === "warning" &&
      oldStatus !== "warning" &&
      oldStatus !== "critical"
    ) {
      const { alerts } = get();
      const usagePercentage = (resource.allocated / resource.total) * 100;
      const newAlert: ResourceAlert = {
        id: `alert-${resource.id}-${Date.now()}`,
        type: "warning",
        resourceId: resource.id,
        resourceName: resource.name,
        level: "medium",
        message: `High resource usage warning! ${
          resource.name
        } is at ${usagePercentage.toFixed(1)}% capacity.`,
        threshold: 70,
        currentValue: usagePercentage,
        timestamp: new Date().toISOString(),
        acknowledged: false,
      };
      set({ alerts: [...alerts, newAlert] });
      get().recalculateSummary();
    }
  },

  updateResourceAllocation: (resourceId, newAllocated) => {
    const { resources } = get();
    const resource = resources.find((r) => r.id === resourceId);
    if (!resource) return;

    const oldStatus = resource.status;

    const usagePercentage = newAllocated / resource.total;
    const newStatus: Resource["status"] =
      usagePercentage > 0.9
        ? "critical"
        : usagePercentage > 0.7
        ? "warning"
        : "healthy";

    const updatedResources = resources.map((r) =>
      r.id === resourceId
        ? {
            ...r,
            allocated: newAllocated,
            lastUpdated: new Date().toISOString(),
            status: newStatus,
          }
        : r
    );

    set({ resources: updatedResources });

    const updatedResource = updatedResources.find((r) => r.id === resourceId);
    if (updatedResource && oldStatus !== newStatus) {
      get().generateAlert(updatedResource, oldStatus);
    }

    get().recalculateSummary();
  },

  acknowledgeAlert: (alertId) => {
    const { alerts } = get();
    const updatedAlerts = alerts.map((alert) =>
      alert.id === alertId ? { ...alert, acknowledged: true } : alert
    );
    set({ alerts: updatedAlerts });
    get().recalculateSummary();
  },

  removeAlert: (alertId) => {
    const { alerts } = get();
    const updatedAlerts = alerts.filter((alert) => alert.id !== alertId);
    set({ alerts: updatedAlerts });
    get().recalculateSummary();
  },
}));
