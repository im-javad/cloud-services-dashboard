import { ReactNode } from "react";

export interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: ReactNode;
  change?: {
    value: number;
    type: "increase" | "decrease" | "neutral";
  };
}
