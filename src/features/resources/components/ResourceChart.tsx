"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";
import { ResourceChartProps } from "../types/resource.type";
import { getChartColor } from "../utils/cards.util";

const ResourceChart: React.FC<ResourceChartProps> = ({
  resource,
  type = "area",
  height = 250,
  showGrid = true,
}) => {
  const color = getChartColor(resource.type);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const value = payload[0].value;
      const percentage = ((value / resource.total) * 100).toFixed(1);

      return (
        <div className="bg-card border border-default rounded-lg p-3 shadow-lg">
          <p className="text-sm text-muted-foreground mb-1">{label}</p>
          <p className="text-sm font-medium text-card-foreground">
            {new Intl.NumberFormat().format(value)} {resource.unit}
          </p>
          <p className="text-xs text-muted-foreground">
            {percentage}% of total capacity
          </p>
        </div>
      );
    }
    return null;
  };

  const renderChart = () => {
    if (type === "area") {
      return (
        <AreaChart
          data={resource.usageHistory}
          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
        >
          {showGrid && (
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
          )}
          <XAxis
            dataKey="time"
            stroke="var(--color-muted-foreground)"
            fontSize={12}
          />
          <YAxis
            stroke="var(--color-muted-foreground)"
            fontSize={12}
            tickFormatter={(value) =>
              new Intl.NumberFormat("en", { notation: "compact" }).format(value)
            }
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="value"
            stroke={color}
            fill={color}
            fillOpacity={0.2}
            strokeWidth={2}
          />
        </AreaChart>
      );
    }

    return (
      <LineChart
        data={resource.usageHistory}
        margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
      >
        {showGrid && (
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
        )}
        <XAxis
          dataKey="time"
          stroke="var(--color-muted-foreground)"
          fontSize={12}
        />
        <YAxis
          stroke="var(--color-muted-foreground)"
          fontSize={12}
          tickFormatter={(value) =>
            new Intl.NumberFormat("en", { notation: "compact" }).format(value)
          }
        />
        <Tooltip content={<CustomTooltip />} />
        <Line
          type="monotone"
          dataKey="value"
          stroke={color}
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    );
  };

  return (
    <div className="bg-card rounded-lg border border-default p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-card-foreground">
          Usage History
        </h3>
        <div className="flex items-center space-x-2">
          <div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: color }}
          />
          <span className="text-sm text-muted-foreground">{resource.name}</span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={height}>
        {renderChart()}
      </ResponsiveContainer>
    </div>
  );
};

export default ResourceChart;
