"use client";

import { useState, useEffect, useCallback } from "react";
import { ServerFiltersProps } from "../types/server.type";

 const ServerFilters : React.FC<ServerFiltersProps> = ({
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusChange,
  onClearFilters,
}) => {
  const [localSearchTerm, setLocalSearchTerm] = useState(searchTerm);

  const debouncedSearch = useCallback(
    (term: string) => {
      const timeoutId = setTimeout(() => {
        onSearchChange(term);
      }, 1000); // 1 second debounce

      return () => clearTimeout(timeoutId);
    },
    [onSearchChange]
  );

  useEffect(() => {
    const cleanup = debouncedSearch(localSearchTerm);
    return cleanup;
  }, [localSearchTerm, debouncedSearch]);

  useEffect(() => {
    setLocalSearchTerm(searchTerm);
  }, [searchTerm]);

  const hasActiveFilters = localSearchTerm || statusFilter !== "all";

  const handleSearchInputChange = (value: string) => {
    setLocalSearchTerm(value);
  };

  return (
    <div className="bg-card rounded-lg border border-default p-4 mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-4">
        <div className="flex-1 max-w-md">
          <label htmlFor="search" className="sr-only">
            Search servers by name
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg
                className="h-4 w-4 text-muted-foreground"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <input
              id="search"
              type="text"
              placeholder="Search by server name..."
              value={localSearchTerm}
              onChange={(e) => handleSearchInputChange(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-default rounded-md bg-background text-card-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
          <div>
            <label htmlFor="status-filter" className="sr-only">
              Filter by status
            </label>
            <select
              id="status-filter"
              value={statusFilter}
              onChange={(e) => onStatusChange(e.target.value)}
              className="block w-full px-3 py-2 border border-default rounded-md bg-background text-card-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>

          {hasActiveFilters && (
            <button
              onClick={onClearFilters}
              className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-card-foreground border border-default rounded-md hover:bg-muted transition-colors"
            >
              Clear
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default ServerFilters;