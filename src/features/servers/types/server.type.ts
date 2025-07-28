import { Server } from "./serverData.type";

export type { Server };

export interface ServerState {
  servers: Server[];
  filteredServers: Server[];
  selectedServer: Server | null;
  loading: boolean;
  error: string | null;
  searchTerm: string;
  statusFilter: string;
}

export interface ServerActions {
  setServers: (servers: Server[]) => void;
  setSelectedServer: (server: Server | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setSearchTerm: (term: string) => void;
  setStatusFilter: (status: string) => void;
  updateServerStatus: (serverId: string, status: Server["status"]) => void;
  applyFilters: () => void;
  clearFilters: () => void;
}

export interface ServerActionRequest {
  action: "start" | "stop" | "restart";
  serverId: string;
}

export type ServerStore = ServerState & ServerActions;

export interface ServerFiltersProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
  statusFilter: string;
  onStatusChange: (status: string) => void;
  onClearFilters: () => void;
}

export interface ServerListItemProps {
  server: Server;
  onSelect: () => void;
  onAction: (action: "start" | "stop" | "restart") => void;
}

export interface VirtualizedServerListProps {
  servers: Server[];
  onSelectServer: (server: Server) => void;
  onServerAction: (
    serverId: string,
    action: "start" | "stop" | "restart"
  ) => void;
  height?: number;
}

export interface ServerDetailsModalProps {
  server: Server | null;
  isOpen: boolean;
  onClose: () => void;
}
