import { create } from "zustand";
import { ServerStore } from "../types/server.type";

export const useServerStore = create<ServerStore>((set, get) => ({
  servers: [],
  filteredServers: [],
  selectedServer: null,
  loading: false,
  error: null,
  searchTerm: "",
  statusFilter: "all",

  setServers: (servers) => {
    set({ servers, filteredServers: servers });
    get().applyFilters();
  },

  setSelectedServer: (server) => set({ selectedServer: server }),

  setLoading: (loading) => set({ loading }),

  setError: (error) => set({ error }),

  setSearchTerm: (searchTerm) => {
    set({ searchTerm });
    get().applyFilters();
  },

  setStatusFilter: (statusFilter) => {
    set({ statusFilter });
    get().applyFilters();
  },

  updateServerStatus: (serverId, status) => {
    const { servers } = get();
    const updatedServers = servers.map((server) =>
      server.id === serverId ? { ...server, status } : server
    );
    set({ servers: updatedServers });
    get().applyFilters();
  },

  applyFilters: () => {
    const { servers, searchTerm, statusFilter } = get();

    let filtered = servers;

    if (searchTerm) {
      filtered = filtered.filter((server) =>
        server.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter((server) => server.status === statusFilter);
    }

    set({ filteredServers: filtered });
  },

  clearFilters: () => {
    set({
      searchTerm: "",
      statusFilter: "all",
    });
    get().applyFilters();
  },
}));
