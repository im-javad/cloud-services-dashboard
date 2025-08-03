"use client";

import { ResourceCardProps } from "../types/resource.type";
import {
  getStatusColor,
  getTypeIcon,
  getUtilizationColor,
  formatNumber,
} from "../utils/cards.util";

const ResourceCard: React.FC<ResourceCardProps> = ({
  resource,
  onSelect,
  onAllocate,
  onDeallocate,
}) => {
  const utilizationPercentage = (resource.allocated / resource.total) * 100;

  return (
    <div className="bg-card rounded-lg border border-default p-6 hover:shadow-lg transition-all duration-300 transform hover:scale-105">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-primary/10 rounded-lg text-primary">
            {getTypeIcon(resource.type)}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-card-foreground">
              {resource.name}
            </h3>
            <p className="text-sm text-muted-foreground">
              {resource.category} • {resource.location}
            </p>
          </div>
        </div>
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
            resource.status
          )}`}
        >
          {resource.status}
        </span>
      </div>

      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-muted-foreground">Usage</span>
          <span className="text-sm font-medium text-card-foreground">
            {formatNumber(resource.allocated)} / {formatNumber(resource.total)}{" "}
            {resource.unit}
          </span>
        </div>
        <div className="w-full bg-muted rounded-full h-3">
          <div
            className={`h-3 rounded-full transition-all duration-300 ${getUtilizationColor(
              utilizationPercentage
            )}`}
            style={{ width: `${Math.min(utilizationPercentage, 100)}%` }}
          />
        </div>
        <div className="flex justify-between items-center mt-1">
          <span className="text-xs text-muted-foreground">
            {utilizationPercentage.toFixed(1)}% utilized
          </span>
          <span className="text-xs text-muted-foreground">
            {formatNumber(resource.total - resource.allocated)} {resource.unit}{" "}
            available
          </span>
        </div>
      </div>

      {resource.performance && (
        <div className="mb-4">
          <h4 className="text-sm font-medium text-card-foreground mb-2">
            Performance
          </h4>
          <div className="grid grid-cols-2 gap-3 text-xs">
            {resource.type === "database" && (
              <>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">CPU:</span>
                  <span className="font-medium">
                    {resource.performance.cpu}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Memory:</span>
                  <span className="font-medium">
                    {resource.performance.memory}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">IOPS:</span>
                  <span className="font-medium">
                    {formatNumber(resource.performance.iops!)}
                  </span>
                </div>
              </>
            )}
            {resource.type === "network" && (
              <>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Latency:</span>
                  <span className="font-medium">
                    {resource.performance.latency}ms
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Uptime:</span>
                  <span className="font-medium">
                    {resource.performance.uptime}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Packet Loss:</span>
                  <span className="font-medium">
                    {resource.performance.packetLoss}%
                  </span>
                </div>
              </>
            )}
            {resource.type === "storage" && (
              <>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Read:</span>
                  <span className="font-medium">
                    {resource.performance.readSpeed} MB/s
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Write:</span>
                  <span className="font-medium">
                    {resource.performance.writeSpeed} MB/s
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">IOPS:</span>
                  <span className="font-medium">
                    {formatNumber(resource.performance.iops!)}
                  </span>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      <div className="flex space-x-2">
        <button
          onClick={() => onSelect(resource)}
          className="flex-1 px-4 py-2 text-sm bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
        >
          View Details
        </button>
        <button
          onClick={() => onAllocate(resource.id)}
          disabled={resource.allocated >= resource.total}
          className="px-4 py-2 text-sm border border-default text-card-foreground rounded-md hover:bg-muted transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Allocate
        </button>
        <button
          onClick={() => onDeallocate(resource.id)}
          disabled={resource.allocated <= 0}
          className="px-4 py-2 text-sm border border-default text-card-foreground rounded-md hover:bg-muted transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Deallocate
        </button>
      </div>
    </div>
  );
};

export default ResourceCard;
