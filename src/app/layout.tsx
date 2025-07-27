import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/core/providers/ui/ThemeProvider";
import { LayoutProvider } from "@/core/providers/ui/LayoutProvider";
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
          <LayoutProvider>{children}</LayoutProvider>
        </ThemeProvider>
      </body>
    </html>
  );
};

export default RootLayout;
