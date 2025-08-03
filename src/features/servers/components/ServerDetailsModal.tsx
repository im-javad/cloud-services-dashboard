"use client";

import { useEffect, useState } from "react";
import { ServerDetailsModalProps } from "../types/server.type";
import { ServerLog } from "../types/serverData.type";
import { serversApi } from "../services/serversApi";
import { getLogLevelColor, getStatusColor } from "../utils/List.util";

const ServerDetailsModal : React.FC<ServerDetailsModalProps> = ({
  server,
  isOpen,
  onClose,
}) => {
  const [logs, setLogs] = useState<ServerLog[]>([]);
  const [logsLoading, setLogsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    if (server && isOpen) {
      fetchServerLogs(1);
    }
  }, [server, isOpen]);

  const fetchServerLogs = async (page: number) => {
    if (!server) return;

    setLogsLoading(true);
    try {
      const response = await serversApi.getServerLogs(server.id, page, 10);
      if (response.success && response.data) {
        setLogs(response.data.data);
        setCurrentPage(response.data.page);
        setTotalPages(Math.ceil(response.data.total / response.data.limit));
      }
    } catch (error) {
      console.error("Failed to fetch server logs:", error);
    } finally {
      setLogsLoading(false);
    }
  };

  const formatTimestamp = (timestamp: string) => {
    return new Date(timestamp).toLocaleString();
  };

  const formatUptime = (uptime: number) => {
    const days = Math.floor(uptime / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (uptime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    const minutes = Math.floor((uptime % (1000 * 60 * 60)) / (1000 * 60));

    return `${days}d ${hours}h ${minutes}m`;
  };

  if (!isOpen || !server) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div
        className="fixed inset-0 bg-background/80 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-card rounded-lg border border-default shadow-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
          <div className="flex items-center justify-between p-6 border-b border-default">
            <div className="flex items-center space-x-3">
              <div
                className={`w-4 h-4 rounded-full ${getStatusColor(
                  server.status
                )}`}
              />
              <div>
                <h2 className="text-xl font-semibold text-card-foreground">
                  {server.name}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {server.ip} • {server.region}
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 hover:bg-muted rounded-lg transition-colors"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              <div className="bg-muted/30 rounded-lg p-4">
                <h3 className="text-sm font-semibold text-card-foreground mb-3">
                  Basic Info
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Type:</span>
                    <span className="font-medium text-card-foreground capitalize">
                      {server.type}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Status:</span>
                    <span className="font-medium text-card-foreground capitalize">
                      {server.status}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Region:</span>
                    <span className="font-medium text-card-foreground">
                      {server.region}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      Last Activity:
                    </span>
                    <span className="font-medium text-card-foreground">
                      {formatTimestamp(server.lastActivity)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-muted/30 rounded-lg p-4">
                <h3 className="text-sm font-semibold text-card-foreground mb-3">
                  Resource Usage
                </h3>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground">CPU</span>
                      <span className="font-medium text-card-foreground">
                        {server.cpu.toFixed(1)}%
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${Math.min(server.cpu, 100)}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground">Memory</span>
                      <span className="font-medium text-card-foreground">
                        {server.memory.toFixed(1)}%
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="bg-green-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${Math.min(server.memory, 100)}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground">Storage</span>
                      <span className="font-medium text-card-foreground">
                        {server.storage.toFixed(1)}%
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="bg-orange-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${Math.min(server.storage, 100)}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-muted/30 rounded-lg p-4">
                <h3 className="text-sm font-semibold text-card-foreground mb-3">
                  Uptime
                </h3>
                <div className="text-center">
                  <div className="text-2xl font-bold text-card-foreground mb-1">
                    {formatUptime(server.uptime)}
                  </div>
                  <p className="text-sm text-muted-foreground">Total uptime</p>
                </div>
              </div>
            </div>

            <div className="bg-muted/30 rounded-lg p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-card-foreground">
                  Server Logs
                </h3>
                <button
                  onClick={() => fetchServerLogs(currentPage)}
                  disabled={logsLoading}
                  className="px-3 py-1 text-sm bg-primary text-primary-foreground rounded-md hover:bg-primary/90 disabled:opacity-50 transition-colors"
                >
                  {logsLoading ? "Loading..." : "Refresh"}
                </button>
              </div>

              {logsLoading ? (
                <div className="space-y-2">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="animate-pulse">
                      <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
                      <div className="h-3 bg-muted rounded w-1/2"></div>
                    </div>
                  ))}
                </div>
              ) : (
                <>
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {logs.map((log, index) => (
                      <div
                        key={index}
                        className="border border-default rounded-md p-3"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${getLogLevelColor(
                              log.level
                            )}`}
                          >
                            {log.level.toUpperCase()}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {formatTimestamp(log.timestamp)}
                          </span>
                        </div>
                        <p className="text-sm text-card-foreground">
                          {log.message}
                        </p>
                      </div>
                    ))}
                  </div>

                  {totalPages > 1 && (
                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-default">
                      <div className="text-sm text-muted-foreground">
                        Page {currentPage} of {totalPages}
                      </div>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => fetchServerLogs(currentPage - 1)}
                          disabled={currentPage === 1 || logsLoading}
                          className="px-3 py-1 text-sm border border-default rounded-md hover:bg-muted disabled:opacity-50 transition-colors"
                        >
                          Previous
                        </button>
                        <button
                          onClick={() => fetchServerLogs(currentPage + 1)}
                          disabled={currentPage === totalPages || logsLoading}
                          className="px-3 py-1 text-sm border border-default rounded-md hover:bg-muted disabled:opacity-50 transition-colors"
                        >
                          Next
                        </button>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ServerDetailsModal;