"use client";

import { FixedSizeList as List } from "react-window";
import ServerListItem from "./ServerListItem";
import { VirtualizedServerListProps } from "../types/server.type";

const VirtualizedServerList: React.FC<VirtualizedServerListProps> = ({
  servers,
  onSelectServer,
  onServerAction,
  height = 600,
}) => {
  const itemSize = 100; // Height of each server item

  if (servers.length === 0) {
    return (
      <div className="bg-card rounded-lg border border-default p-8">
        <div className="text-center">
          <svg
            className="w-12 h-12 mx-auto text-muted-foreground mb-4"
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
          <h3 className="text-lg font-semibold text-card-foreground mb-2">
            No servers found
          </h3>
          <p className="text-muted-foreground">
            Try adjusting your search filters
          </p>
        </div>
      </div>
    );
  }

  const Row = ({
    index,
    style,
  }: {
    index: number;
    style: React.CSSProperties;
  }) => (
    <div style={style} className="px-4">
      <ServerListItem
        server={servers[index]}
        onSelect={() => onSelectServer(servers[index])}
        onAction={(action: "start" | "stop" | "restart") =>
          onServerAction(servers[index].id, action)
        }
      />
    </div>
  );

  return (
    <div className="bg-card rounded-lg border border-default">
      <div className="p-4 border-b border-default">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-card-foreground">
            Servers ({servers.length})
          </h2>
          <div className="text-sm text-muted-foreground">
            Showing {servers.length} servers
          </div>
        </div>
      </div>

      <div className="relative">
        <List
          height={height}
          itemCount={servers.length}
          itemSize={itemSize}
          width="100%"
          className="scrollbar-thin scrollbar-thumb-muted scrollbar-track-background"
        >
          {Row}
        </List>
      </div>
    </div>
  );
};

export default VirtualizedServerList;
