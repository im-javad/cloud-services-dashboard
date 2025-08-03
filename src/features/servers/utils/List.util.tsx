import { Server } from "../types/server.type";
import { ServerLog } from "../types/serverData.type";

export const getStatusColor = (status: Server["status"]) => {
  switch (status) {
    case "active":
      return "bg-green-500";
    case "inactive":
      return "bg-red-500";
    case "maintenance":
      return "bg-yellow-500";
    case "error":
      return "bg-red-600";
    default:
      return "bg-gray-500";
  }
};

export const getStatusText = (status: Server["status"]) => {
  switch (status) {
    case "active":
      return "Active";
    case "inactive":
      return "Inactive";
    case "maintenance":
      return "Maintenance";
    case "error":
      return "Error";
    default:
      return "Unknown";
  }
};

export const getLogLevelColor = (level: ServerLog["level"]) => {
    switch (level) {
      case "error":
        return "bg-red-100 text-red-800";
      case "warning":
        return "bg-yellow-100 text-yellow-800";
      case "info":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };