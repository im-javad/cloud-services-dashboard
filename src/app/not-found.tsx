"use client";

import Link from "next/link";

const NotFound: React.FC = () => {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center max-w-md mx-auto px-4">
        <div className="mb-8">
          <div className="relative">
            <div className="text-8xl font-bold text-primary opacity-20 select-none">
              404
            </div>
          </div>
        </div>

        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-card-foreground mb-3">
            Page Not Found
          </h1>
          <p className="text-lg text-muted-foreground mb-2">
            The page you&apos;re looking for doesn&apos;t exist.
          </p>
          <p className="text-sm text-muted-foreground">
            It might have been moved, deleted, or you entered the wrong URL.
          </p>
        </div>

        <div className="space-y-4">
          <Link
            href="/"
            className="inline-flex items-center px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity duration-200"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
              />
            </svg>
            Back to Dashboard
          </Link>

          <div className="flex justify-center space-x-4">
            <Link
              href="/servers"
              className="text-primary hover:text-accent underline underline-offset-4 transition-colors duration-200"
            >
              View Servers
            </Link>
            <Link
              href="/resources"
              className="text-primary hover:text-accent underline underline-offset-4 transition-colors duration-200"
            >
              View Resources
            </Link>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-default">
          <div className="flex items-center justify-center text-sm text-muted-foreground">
            <svg
              className="w-4 h-4 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            Need help? Check the{" "}
            <button
              onClick={() => window.history.back()}
              className="text-primary hover:text-accent underline underline-offset-4 ml-1 transition-colors duration-200"
            >
              previous page
            </button>{" "}
            or contact support.
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
