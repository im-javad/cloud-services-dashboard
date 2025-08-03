export interface ServerLog {
  timestamp: string;
  level: "info" | "warning" | "error";
  message: string;
}

export interface Server {
  id: string;
  name: string;
  ip: string;
  status: "active" | "inactive" | "maintenance" | "error";
  region: string;
  cpu: number;
  memory: number;
  storage: number;
  uptime: number;
  type:
    | "web"
    | "database"
    | "api"
    | "load-balancer"
    | "cache"
    | "storage"
    | "monitoring"
    | "backup"
    | "security"
    | "development";
  lastActivity: string;
  logs: ServerLog[];
}
