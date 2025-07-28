import { useCallback, useEffect } from "react";
import { useServerStore } from "../store/serverStore";
import { serversApi } from "../services/serversApi";
import { Server } from "../types/serverData.type";
import { ServerActionRequest } from "../types/server.type";

export const useServers = () => {
  const {
    servers,
    filteredServers,
    error,
    searchTerm,
    statusFilter,
    setServers,
    setSelectedServer,
    setLoading,
    setError,
    setSearchTerm,
    setStatusFilter,
    updateServerStatus,
    clearFilters,
  } = useServerStore();

  const fetchServers = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await serversApi.getServers();

      if (response.success && response.data) {
        setServers(response.data);
      } else {
        setError(response.error || "Failed to fetch servers");
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }, [setServers, setLoading, setError]);

  const fetchServer = useCallback(
    async (id: string) => {
      setLoading(true);
      setError(null);

      try {
        const response = await serversApi.getServer(id);

        if (response.success && response.data) {
          setSelectedServer(response.data);
          return response.data;
        } else {
          setError(response.error || "Failed to fetch server");
          return null;
        }
      } catch (error) {
        setError(error instanceof Error ? error.message : "Unknown error");
        return null;
      } finally {
        setLoading(false);
      }
    },
    [setSelectedServer, setLoading, setError]
  );

  const performServerAction = useCallback(
    async (request: ServerActionRequest) => {
      setError(null);

      try {
        const response = await serversApi.performServerAction(request);

        if (response.success) {
          let newStatus: Server["status"];
          switch (request.action) {
            case "start":
              newStatus = "active";
              break;
            case "stop":
              newStatus = "inactive";
              break;
            case "restart":
              newStatus = "active";
              break;
            default:
              newStatus = "active";
          }

          updateServerStatus(request.serverId, newStatus);

          return { success: true, message: response.message };
        } else {
          setError(response.error || "Action failed");
          return { success: false, message: response.error };
        }
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : "Unknown error";
        setError(errorMessage);
        return { success: false, message: errorMessage };
      }
    },
    [servers, updateServerStatus, setError]
  );

  useEffect(() => {
    fetchServers();
  }, [fetchServers]);

  return {
    filteredServers,
    error,
    searchTerm,
    statusFilter,
    setSearchTerm,
    setStatusFilter,
    clearFilters,
    fetchServer,
    performServerAction,
  };
};
