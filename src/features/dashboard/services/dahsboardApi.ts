import { ApiResponse } from "@/core/types/api.type";
import { DashboardData } from "../types/dashboardData.type";

// Mock API delay for realistic simulation
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const dashboardApi = {
  async getDashboardData(): Promise<ApiResponse<DashboardData>> {
    try {
      await delay(300); // Simulate network delay
      const response = await fetch("/data/dashboard.json");

      if (!response.ok) {
        throw new Error("Failed to fetch dashboard data");
      }

      const dashboardData = await response.json();
      return {
        success: true,
        data: dashboardData,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      };
    }
  },
};
