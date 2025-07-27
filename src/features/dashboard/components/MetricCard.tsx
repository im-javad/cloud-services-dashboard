"use client";

import { MetricCardProps } from "../types/cards.type";
import { getChangeColor, getChangeIcon } from "../utils/Metrics.util";

const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  subtitle,
  icon,
  change,
}) => {
  return (
    <div className="bg-card rounded-lg p-6 border border-default hover:shadow-lg transition-all duration-300 transform hover:scale-105">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm text-muted-foreground font-medium mb-1">
            {title}
          </p>
          <div className="flex items-baseline">
            <p className="text-2xl md:text-3xl font-bold text-card-foreground">
              {value}
            </p>
            {change && (
              <div
                className={`flex items-center ml-2 ${getChangeColor(
                  change.type
                )}`}
              >
                {getChangeIcon(change.type)}
                <span className="text-sm font-medium ml-1">
                  {Math.abs(change.value)}%
                </span>
              </div>
            )}
          </div>
          {subtitle && (
            <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>
          )}
        </div>
        <div className="flex-shrink-0 ml-4">
          <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
            {icon}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MetricCard;
