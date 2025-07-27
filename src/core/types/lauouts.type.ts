import { ReactNode } from "react";

export interface MainLayoutProps {
  children: ReactNode;
  title?: string;
}

export interface AuthLayoutProps {
  children: React.ReactNode;
}
