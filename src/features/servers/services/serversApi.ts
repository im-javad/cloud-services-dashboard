import { ApiResponse, PaginatedResponse } from "@/core/types/api.type";
import { Server } from "../types/serverData.type";
import { ServerActionRequest } from "../types/server.type";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const serversApi = {
  async getServers(): Promise<ApiResponse<Server[]>> {
    try {
      await delay(500); // Simulate network delay
      const response = await fetch("/data/servers.json");

      if (!response.ok) {
        throw new Error("Failed to fetch servers");
      }

      const servers = await response.json();
      return {
        success: true,
        data: servers,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      };
    }
  },

  async getServer(id: string): Promise<ApiResponse<Server>> {
    try {
      await delay(200);
      const serversResponse = await this.getServers();

      if (!serversResponse.success || !serversResponse.data) {
        return {
          success: false,
          error: "Failed to fetch servers",
        };
      }

      const server = serversResponse.data.find((s) => s.id === id);

      if (!server) {
        return {
          success: false,
          error: "Server not found",
        };
      }

      return {
        success: true,
        data: server,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      };
    }
  },

  async performServerAction(
    request: ServerActionRequest
  ): Promise<ApiResponse<string>> {
    try {
      await delay(1000); // Simulate server action delay

      return {
        success: true,
        data: `Server ${request.serverId} ${request.action} action completed successfully`,
        message: `${request.action} operation completed`,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      };
    }
  },

  async getServerLogs(
    serverId: string,
    page: number = 1,
    limit: number = 50
  ): Promise<ApiResponse<PaginatedResponse<any>>> {
    try {
      await delay(300);
      const serverResponse = await this.getServer(serverId);

      if (!serverResponse.success || !serverResponse.data) {
        return {
          success: false,
          error: "Server not found",
        };
      }

      const logs = serverResponse.data.logs;
      const total = logs.length;
      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + limit;
      const paginatedLogs = logs.slice(startIndex, endIndex);

      return {
        success: true,
        data: {
          data: paginatedLogs,
          total,
          page,
          limit,
          hasNext: endIndex < total,
          hasPrev: page > 1,
        },
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      };
    }
  },
};
