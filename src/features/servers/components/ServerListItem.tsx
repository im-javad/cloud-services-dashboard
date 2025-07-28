"use client";

import { useState } from "react";
import { ServerListItemProps } from "../types/server.type";
import { getStatusColor, getStatusText } from "../utils/List.util";

const ServerListItem : React.FC<ServerListItemProps> = ({
  server,
  onSelect,
  onAction,
}) => {
  const [isActionLoading, setIsActionLoading] = useState(false);

  const handleAction = async (action: "start" | "stop" | "restart") => {
    setIsActionLoading(true);
    try {
      await onAction(action);
    } finally {
      setIsActionLoading(false);
    }
  };

  const getActionButtons = () => {
    const buttons = [];

    if (server.status === "inactive" || server.status === "error") {
      buttons.push(
        <button
          key="start"
          onClick={(e) => {
            e.stopPropagation();
            handleAction("start");
          }}
          disabled={isActionLoading}
          className="px-3 py-1 text-xs font-medium text-green-700 bg-green-100 rounded-md hover:bg-green-200 disabled:opacity-50 transition-colors"
        >
          Start
        </button>
      );
    }

    if (server.status === "active") {
      buttons.push(
        <button
          key="stop"
          onClick={(e) => {
            e.stopPropagation();
            handleAction("stop");
          }}
          disabled={isActionLoading}
          className="px-3 py-1 text-xs font-medium text-red-700 bg-red-100 rounded-md hover:bg-red-200 disabled:opacity-50 transition-colors"
        >
          Stop
        </button>
      );
    }

    if (server.status === "active" || server.status === "maintenance") {
      buttons.push(
        <button
          key="restart"
          onClick={(e) => {
            e.stopPropagation();
            handleAction("restart");
          }}
          disabled={isActionLoading}
          className="px-3 py-1 text-xs font-medium text-blue-700 bg-blue-100 rounded-md hover:bg-blue-200 disabled:opacity-50 transition-colors"
        >
          Restart
        </button>
      );
    }

    return buttons;
  };

  const formatUptime = (uptime: number) => {
    const days = Math.floor(uptime / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (uptime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );

    if (days > 0) {
      return `${days}d ${hours}h`;
    }
    return `${hours}h`;
  };

  return (
    <div
      onClick={onSelect}
      className="flex items-center justify-between p-4 border border-default rounded-lg hover:bg-muted/50 cursor-pointer transition-all duration-200 mb-2"
    >
      <div className="flex items-center space-x-4 flex-1">
        <div className="flex items-center space-x-2">
          <div
            className={`w-3 h-3 rounded-full ${getStatusColor(server.status)}`}
            title={getStatusText(server.status)}
          ></div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-4">
            <div>
              <h3 className="text-sm font-semibold text-card-foreground truncate">
                {server.name}
              </h3>
              <p className="text-xs text-muted-foreground">
                {server.ip} • {server.region}
              </p>
            </div>

            <div className="flex items-center space-x-6 text-xs text-muted-foreground">
              <div>
                <span className="font-medium">CPU:</span>{" "}
                {server.cpu.toFixed(1)}%
              </div>
              <div>
                <span className="font-medium">Memory:</span>{" "}
                {server.memory.toFixed(1)}%
              </div>
              <div>
                <span className="font-medium">Storage:</span>{" "}
                {server.storage.toFixed(1)}%
              </div>
              <div>
                <span className="font-medium">Uptime:</span>{" "}
                {formatUptime(server.uptime)}
              </div>
            </div>
          </div>
        </div>

        <div className="flex-shrink-0">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
            {server.type}
          </span>
        </div>
      </div>

      <div className="flex items-center space-x-2 ml-4">
        {isActionLoading ? (
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
        ) : (
          getActionButtons()
        )}

        <button
          onClick={(e) => {
            e.stopPropagation();
            onSelect();
          }}
          className="px-3 py-1 text-xs font-medium text-muted-foreground hover:text-card-foreground transition-colors"
        >
          Details
        </button>
      </div>
    </div>
  );
};

export default ServerListItem;
