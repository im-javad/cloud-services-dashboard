"use client";

import { useEffect, useState } from "react";
import { useAuthStore } from "@/features/auth/store/authStore";
import LoginForm from "@/features/auth/components/LoginForm";
import LoadingSpinner from "@/shared/atom/LoadingSpinner";
import { AuthLayoutProps } from "../types/lauouts.type";

const AuthLayout: React.FC<AuthLayoutProps> = ({ children }) => {
  const { isAuthenticated } = useAuthStore();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Add a small delay to prevent hydration issues
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <LoginForm />;
  }

  return <>{children}</>;
};

export default AuthLayout;
