import { useEffect, useCallback } from "react";
import { useResourceStore } from "../store/resourceStore";
import { resourceApi } from "../services/resourceApi";
import { AllocationRequest } from "../types/resourceData.type";

export const useResources = () => {
  const {
    resources,
    alerts,
    summary,
    selectedResource,
    error,
    setResources,
    setAlerts,
    setSummary,
    setSelectedResource,
    setLoading,
    setError,
    updateResourceAllocation,
    acknowledgeAlert,
    removeAlert,
  } = useResourceStore();

  const filteredResources = resources;

  const fetchResourceData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await resourceApi.getResourceData();

      if (response.success && response.data) {
        setResources(response.data.resources);
        setAlerts(response.data.alerts);
        setSummary(response.data.summary);
      } else {
        setError(response.error || "Failed to fetch resource data");
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }, [setResources, setAlerts, setSummary, setLoading, setError]);

  const performAllocation = useCallback(
    async (request: AllocationRequest) => {
      setError(null);

      try {
        const response = await resourceApi.allocateResource(request);

        if (response.success) {
          const resource = resources.find((r) => r.id === request.resourceId);
          if (resource) {
            const newAllocated =
              request.action === "allocate"
                ? resource.allocated + request.amount
                : resource.allocated - request.amount;

            const clampedAllocated = Math.max(
              0,
              Math.min(newAllocated, resource.total)
            );
            updateResourceAllocation(request.resourceId, clampedAllocated);
          }

          return { success: true, message: response.message };
        } else {
          setError(response.error || "Allocation failed");
          return { success: false, message: response.error };
        }
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : "Unknown error";
        setError(errorMessage);
        return { success: false, message: errorMessage };
      }
    },
    [resources, updateResourceAllocation, setError]
  );

  const handleAcknowledgeAlert = useCallback(
    async (alertId: string) => {
      try {
        const response = await resourceApi.acknowledgeAlert(alertId);

        if (response.success) {
          acknowledgeAlert(alertId);
          return { success: true, message: response.message };
        } else {
          return { success: false, message: response.error };
        }
      } catch (error) {
        return {
          success: false,
          message: error instanceof Error ? error.message : "Unknown error",
        };
      }
    },
    [acknowledgeAlert]
  );

  const getCriticalAlerts = useCallback(() => {
    return alerts.filter(
      (alert) => alert.type === "critical" && !alert.acknowledged
    );
  }, [alerts]);

  useEffect(() => {
    fetchResourceData();
  }, [fetchResourceData]);

  return {
    filteredResources,
    summary,
    selectedResource,
    error,
    performAllocation,
    handleAcknowledgeAlert,
    removeAlert,
    setSelectedResource,
    getCriticalAlerts,
  };
};
