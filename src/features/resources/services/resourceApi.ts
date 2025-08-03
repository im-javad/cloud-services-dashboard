import {
  ResourceData,
  Resource,
  AllocationRequest,
} from "../types/resourceData.type";
import { ApiResponse } from "@/core/types/api.type";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const resourceApi = {
  async getResourceData(): Promise<ApiResponse<ResourceData>> {
    try {
      await delay(400); // Simulate network delay
      const response = await fetch("/data/resources.json");

      if (!response.ok) {
        throw new Error("Failed to fetch resources");
      }

      const resourceData = await response.json();
      return {
        success: true,
        data: resourceData,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      };
    }
  },

  async getResource(id: string): Promise<ApiResponse<Resource>> {
    try {
      await delay(200);
      const resourceResponse = await this.getResourceData();

      if (!resourceResponse.success || !resourceResponse.data) {
        return {
          success: false,
          error: "Failed to fetch resources",
        };
      }

      const resource = resourceResponse.data.resources.find((r) => r.id === id);

      if (!resource) {
        return {
          success: false,
          error: "Resource not found",
        };
      }

      return {
        success: true,
        data: resource,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      };
    }
  },

  async allocateResource(
    request: AllocationRequest
  ): Promise<ApiResponse<string>> {
    try {
      await delay(1500); // Simulate allocation delay

      if (request.amount <= 0) {
        return {
          success: false,
          error: "Allocation amount must be positive",
        };
      }

      const actionText =
        request.action === "allocate" ? "allocated" : "deallocated";
      return {
        success: true,
        data: `Successfully ${actionText} ${request.amount} ${request.unit}`,
        message: `Resource ${request.action} completed successfully`,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      };
    }
  },

  async getResourceUsage(resourceId: string): Promise<ApiResponse<any[]>> {
    try {
      await delay(300);
      const resourceResponse = await this.getResource(resourceId);

      if (!resourceResponse.success || !resourceResponse.data) {
        return {
          success: false,
          error: "Resource not found",
        };
      }

      const usageData = resourceResponse.data.usageHistory;

      return {
        success: true,
        data: usageData,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      };
    }
  },

  async acknowledgeAlert(alertId: string): Promise<ApiResponse<string>> {
    try {
      await delay(500);

      return {
        success: true,
        data: "Alert acknowledged successfully",
        message: "Alert has been acknowledged",
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      };
    }
  },

  async getResourceRecommendations(): Promise<ApiResponse<any[]>> {
    try {
      await delay(800);

      const recommendations = [
        {
          type: "optimization",
          title: "Optimize allocation",
          description:
            "Consider reducing allocation by 10% during off-peak hours",
          impact: "medium",
          savings: 50.25,
        },
        {
          type: "scaling",
          title: "Auto-scaling recommendation",
          description:
            "Enable auto-scaling to handle traffic spikes efficiently",
          impact: "high",
          savings: 120.75,
        },
      ];

      return {
        success: true,
        data: recommendations,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      };
    }
  },

  async scaleResource(
    direction: "up" | "down",
    amount: number
  ): Promise<ApiResponse<string>> {
    try {
      await delay(2000); // Simulate scaling delay

      return {
        success: true,
        data: `Resource scaled ${direction} by ${amount} units`,
        message: `Scaling operation completed successfully`,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      };
    }
  },
};
