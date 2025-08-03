"use client";

import { useState } from "react";
import { Server } from "@/features/servers/types/serverData.type";
import { useServers } from "@/features/servers/hook/useServers";
import ServerFilters from "@/features/servers/components/ServerFilters";
import VirtualizedServerList from "@/features/servers/components/VirtualizedServerList";
import ServerDetailsModal from "@/features/servers/components/ServerDetailsModal";

const ServersPageClient: React.FC = () => {
  const [selectedServer, setSelectedServer] = useState<Server | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const {
    filteredServers,
    error,
    searchTerm,
    statusFilter,
    setSearchTerm,
    setStatusFilter,
    clearFilters,
    performServerAction,
  } = useServers();

  const handleSelectServer = (server: Server) => {
    setSelectedServer(server);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedServer(null);
  };

  const handleServerAction = async (
    serverId: string,
    action: "start" | "stop" | "restart"
  ) => {
    try {
      const result = await performServerAction({ serverId, action });
      if (result.success) {
        console.log(`Server ${action} operation completed successfully`);
      } else {
        console.error(`Server action failed: ${result.message}`);
      }
    } catch (err) {
      console.error("An unexpected error occurred while performing the action");
    }
  };

  if (error) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="text-red-500 mb-2">
            <svg
              className="w-12 h-12 mx-auto"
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
          <h3 className="text-lg font-semibold text-card-foreground mb-1">
            Error Loading Servers
          </h3>
          <p className="text-muted-foreground">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-card rounded-lg p-4 border border-default hover:shadow-md transition-shadow">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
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
                  d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2 4h.01M7 16h.01"
                />
              </svg>
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-muted-foreground">
                Total Servers
              </h3>
              <p className="text-2xl font-bold text-card-foreground">
                {filteredServers.length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-card rounded-lg p-4 border border-default hover:shadow-md transition-shadow">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <div className="w-6 h-6 bg-green-500 rounded-full"></div>
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-muted-foreground">
                Active
              </h3>
              <p className="text-2xl font-bold text-card-foreground">
                {filteredServers.filter((s) => s.status === "active").length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-card rounded-lg p-4 border border-default hover:shadow-md transition-shadow">
          <div className="flex items-center">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <div className="w-6 h-6 bg-yellow-500 rounded-full"></div>
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-muted-foreground">
                Maintenance
              </h3>
              <p className="text-2xl font-bold text-card-foreground">
                {
                  filteredServers.filter((s) => s.status === "maintenance")
                    .length
                }
              </p>
            </div>
          </div>
        </div>

        <div className="bg-card rounded-lg p-4 border border-default hover:shadow-md transition-shadow">
          <div className="flex items-center">
            <div className="p-2 bg-red-100 rounded-lg">
              <div className="w-6 h-6 bg-red-500 rounded-full"></div>
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-muted-foreground">
                Issues
              </h3>
              <p className="text-2xl font-bold text-card-foreground">
                {
                  filteredServers.filter(
                    (s) => s.status === "error" || s.status === "inactive"
                  ).length
                }
              </p>
            </div>
          </div>
        </div>
      </div>

      <ServerFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        onClearFilters={clearFilters}
      />

      <VirtualizedServerList
        servers={filteredServers}
        onSelectServer={handleSelectServer}
        onServerAction={handleServerAction}
        height={600}
      />

      <ServerDetailsModal
        server={selectedServer}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
};

export default ServersPageClient;
