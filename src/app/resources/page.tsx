"use client";

import { useState } from "react";
import { useResources } from "@/features/resources/hook/useResources";
import {
  AllocationRequest,
  Resource,
} from "@/features/resources/types/resourceData.type";
import AlertPanel from "@/features/resources/components/AlertPanel";
import ResourceCard from "@/features/resources/components/ResourceCard";
import ResourceChart from "@/features/resources/components/ResourceChart";
import AllocationModal from "@/features/resources/components/AllocationModal";

const ResourcesPage: React.FC = () => {
  const {
    filteredResources,
    summary,
    selectedResource,
    error,
    performAllocation,
    handleAcknowledgeAlert,
    removeAlert,
    setSelectedResource,
    getCriticalAlerts,
  } = useResources();

  const [allocationModal, setAllocationModal] = useState<{
    isOpen: boolean;
    resource: Resource | null;
    action: "allocate" | "deallocate";
  }>({
    isOpen: false,
    resource: null,
    action: "allocate",
  });

  const [viewMode, setViewMode] = useState<"grid" | "chart">("grid");

  const handleResourceSelect = (resource: Resource) => {
    setSelectedResource(resource);
    setViewMode("chart");
  };

  const handleAllocation = (
    resourceId: string,
    action: "allocate" | "deallocate"
  ) => {
    const resource = filteredResources.find((r) => r.id === resourceId);
    if (resource) {
      setAllocationModal({
        isOpen: true,
        resource,
        action,
      });
    }
  };

  const handleAllocationSubmit = async (request: AllocationRequest) => {
    const result = await performAllocation(request);

    if (result.success) {
      console.log("Resource allocation updated successfully:", result.message);
      setAllocationModal({ isOpen: false, resource: null, action: "allocate" });
    } else {
      console.error("Allocation failed:", result.message);
    }

    return result;
  };

  const handleAlertAcknowledge = async (alertId: string) => {
    const result = await handleAcknowledgeAlert(alertId);

    if (result.success) {
      console.log("Alert acknowledged:", result.message);
    } else {
      console.error("Failed to acknowledge alert:", result.message);
    }
  };

  const handleAlertDismiss = (alertId: string) => {
    removeAlert(alertId);
    console.log("Alert dismissed");
  };

  // Get only critical alerts for display
  const criticalAlerts = getCriticalAlerts();

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="w-12 h-12 mx-auto bg-red-100 rounded-full flex items-center justify-center mb-4">
            <svg
              className="w-6 h-6 text-red-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-card-foreground mb-2">
            Error Loading Resources
          </h3>
          <p className="text-muted-foreground">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-card-foreground">
              Resource Management
            </h1>
            <p className="text-muted-foreground mt-1">
              Monitor and manage your cloud resources
            </p>
          </div>

          <div className="flex items-center space-x-2 mt-4 lg:mt-0">
            <span className="text-sm text-muted-foreground">View:</span>
            <div className="flex border border-default rounded-lg">
              <button
                onClick={() => setViewMode("grid")}
                className={`px-3 py-1 text-sm rounded-l-lg transition-colors ${
                  viewMode === "grid"
                    ? "bg-primary text-primary-foreground"
                    : "text-card-foreground hover:bg-muted"
                }`}
              >
                Grid
              </button>
              <button
                onClick={() => setViewMode("chart")}
                className={`px-3 py-1 text-sm rounded-r-lg transition-colors ${
                  viewMode === "chart"
                    ? "bg-primary text-primary-foreground"
                    : "text-card-foreground hover:bg-muted"
                }`}
              >
                Chart
              </button>
            </div>
          </div>
        </div>

        {summary && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-card rounded-lg border border-default p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">
                    Total Resources
                  </p>
                  <p className="text-2xl font-bold text-card-foreground">
                    {summary.totalResources}
                  </p>
                </div>
                <div className="p-3 bg-blue-100 rounded-full">
                  <svg
                    className="w-6 h-6 text-blue-600"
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
                </div>
              </div>
            </div>

            <div className="bg-card rounded-lg border border-default p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Healthy</p>
                  <p className="text-2xl font-bold text-green-600">
                    {summary.healthyResources}
                  </p>
                </div>
                <div className="p-3 bg-green-100 rounded-full">
                  <svg
                    className="w-6 h-6 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-lg border border-default p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">
                    Critical Issues
                  </p>
                  <p className="text-2xl font-bold text-red-600">
                    {summary.criticalResources}
                  </p>
                </div>
                <div className="p-3 bg-red-100 rounded-full">
                  <svg
                    className="w-6 h-6 text-red-600"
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
              </div>
            </div>
          </div>
        )}

        {criticalAlerts.length > 0 && (
          <AlertPanel
            alerts={criticalAlerts}
            onAcknowledge={handleAlertAcknowledge}
            onDismiss={handleAlertDismiss}
          />
        )}

        <>
          {viewMode === "grid" ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredResources.map((resource) => (
                <ResourceCard
                  key={resource.id}
                  resource={resource}
                  onSelect={handleResourceSelect}
                  onAllocate={(id) => handleAllocation(id, "allocate")}
                  onDeallocate={(id) => handleAllocation(id, "deallocate")}
                />
              ))}
            </div>
          ) : (
            <div className="space-y-6">
              {selectedResource && (
                <ResourceChart
                  resource={selectedResource}
                  type="area"
                  height={300}
                />
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredResources.map((resource) => (
                  <ResourceChart
                    key={resource.id}
                    resource={resource}
                    type="line"
                    height={200}
                    showGrid={false}
                  />
                ))}
              </div>
            </div>
          )}

          {filteredResources.length === 0 && (
            <div className="text-center py-12">
              <div className="w-12 h-12 mx-auto bg-muted rounded-full flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-muted-foreground"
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
              </div>
              <h3 className="text-lg font-medium text-card-foreground mb-2">
                No Resources Found
              </h3>
              <p className="text-muted-foreground">
                No resources available to display.
              </p>
            </div>
          )}
        </>
      </div>

      <AllocationModal
        resource={allocationModal.resource}
        isOpen={allocationModal.isOpen}
        action={allocationModal.action}
        onClose={() =>
          setAllocationModal({
            isOpen: false,
            resource: null,
            action: "allocate",
          })
        }
        onSubmit={handleAllocationSubmit}
      />
    </>
  );
};

export default ResourcesPage;
