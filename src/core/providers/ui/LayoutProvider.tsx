"use client";

import { useAuthStore } from "@/features/auth/store/authStore";
import { MainLayout } from "@/core/layouts/MainLayout";
import AuthLayout from "@/core/layouts/AuthLayout";

interface LayoutProviderProps {
  children: React.ReactNode;
}

export const LayoutProvider: React.FC<LayoutProviderProps> = ({ children }) => {
  const { isAuthenticated } = useAuthStore();

  if (isAuthenticated) {
    return <MainLayout>{children}</MainLayout>;
  }

  return <AuthLayout>{children}</AuthLayout>;
};
