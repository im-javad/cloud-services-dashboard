import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/core/providers/ui/ThemeProvider";
import { MainLayout } from "@/core/layouts/MainLayout";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cloud Services Dashboard",
  description: "Monitor and manage your cloud infrastructure",
};

const inter = Inter({ subsets: ["latin"] });

const RootLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          <MainLayout>{children}</MainLayout>
        </ThemeProvider>
      </body>
    </html>
  );
};

export default RootLayout;
