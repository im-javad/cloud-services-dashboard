"use client";

import { formatTime } from "@/core/util/time.util";
import { AlertPanelProps } from "../types/resource.type";
import {
  getAlertBorderColor,
  getAlertIcon,
  getLevelBadge,
} from "../utils/alerts.util";

const AlertPanel: React.FC<AlertPanelProps> = ({
  alerts,
  onAcknowledge,
  onDismiss,
}) => {
  const unacknowledgedAlerts = alerts.filter((alert) => !alert.acknowledged);

  return (
    <div className="bg-card rounded-lg border border-default p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-card-foreground">
          Resource Alerts
        </h2>
      </div>

      {alerts.length === 0 ? (
        <div className="text-center py-8">
          <div className="w-12 h-12 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-4">
            <svg
              className="w-6 h-6 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-card-foreground mb-1">
            All Clear!
          </h3>
          <p className="text-muted-foreground">
            No active alerts for your resources
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {unacknowledgedAlerts.length > 0 && (
            <div>
              <h3 className="text-sm font-medium text-card-foreground mb-3">
                Active Alerts ({unacknowledgedAlerts.length})
              </h3>
              <div className="space-y-3">
                {unacknowledgedAlerts.map((alert) => (
                  <div
                    key={alert.id}
                    className={`p-4 border rounded-lg ${getAlertBorderColor(
                      alert.type
                    )}`}
                  >
                    <div className="flex items-start space-x-3">
                      {getAlertIcon(alert.type)}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-sm font-medium text-card-foreground">
                            {alert.resourceName}
                          </h4>
                          <div className="flex items-center space-x-2">
                            {getLevelBadge(alert.level)}
                            <span className="text-xs text-muted-foreground">
                              {formatTime(alert.timestamp)}
                            </span>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">
                          {alert.message}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="text-xs text-muted-foreground">
                            Current: {alert.currentValue}% | Threshold:{" "}
                            {alert.threshold}%
                          </div>
                          <div className="flex space-x-2">
                            <button
                              onClick={() => onAcknowledge(alert.id)}
                              className="px-3 py-1 text-xs bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
                            >
                              Acknowledge
                            </button>
                            <button
                              onClick={() => onDismiss(alert.id)}
                              className="px-3 py-1 text-xs border border-default text-card-foreground rounded-md hover:bg-muted transition-colors"
                            >
                              Dismiss
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AlertPanel;
