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
import { MetricsChartProps } from "../types/chart.type";

const MetricsChart: React.FC<MetricsChartProps> = ({
  data,
  title,
  type = "line",
  color = "#3b82f6",
  dataKey = "value",
  height = 300,
}) => {
  const isNetworkData = data.length > 0 && "in" in data[0];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border border-default rounded-lg p-3 shadow-lg">
          <p className="text-sm text-muted-foreground mb-1">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p
              key={index}
              className="text-sm font-medium"
              style={{ color: entry.color }}
            >
              {entry.name}: {entry.value}
              {isNetworkData ? " KB/s" : "%"}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const renderChart = () => {
    if (isNetworkData) {
      return (
        <LineChart
          data={data}
          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
          <XAxis
            dataKey="time"
            stroke="var(--color-muted-foreground)"
            fontSize={12}
          />
          <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="in"
            stroke="#10b981"
            strokeWidth={2}
            name="Inbound"
            dot={false}
          />
          <Line
            type="monotone"
            dataKey="out"
            stroke="#f59e0b"
            strokeWidth={2}
            name="Outbound"
            dot={false}
          />
        </LineChart>
      );
    }

    if (type === "area") {
      return (
        <AreaChart
          data={data}
          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
          <XAxis
            dataKey="time"
            stroke="var(--color-muted-foreground)"
            fontSize={12}
          />
          <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey={dataKey}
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
        data={data}
        margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
        <XAxis
          dataKey="time"
          stroke="var(--color-muted-foreground)"
          fontSize={12}
        />
        <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
        <Tooltip content={<CustomTooltip />} />
        <Line
          type="monotone"
          dataKey={dataKey}
          stroke={color}
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    );
  };

  return (
    <div className="bg-card rounded-lg p-6 border border-default">
      <h3 className="text-lg font-semibold text-card-foreground mb-4">
        {title}
      </h3>
      <ResponsiveContainer width="100%" height={height}>
        {renderChart()}
      </ResponsiveContainer>
    </div>
  );
};

export default MetricsChart;
