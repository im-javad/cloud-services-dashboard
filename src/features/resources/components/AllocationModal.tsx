"use client";

import { useState } from "react";
import { Resource, AllocationRequest } from "../types/resourceData.type";

interface AllocationModalProps {
  resource: Resource | null;
  isOpen: boolean;
  action: "allocate" | "deallocate";
  onClose: () => void;
  onSubmit: (
    request: AllocationRequest
  ) => Promise<{ success: boolean; message?: string }>;
}

const AllocationModal: React.FC<AllocationModalProps> = ({
  resource,
  isOpen,
  action,
  onClose,
  onSubmit,
}) => {
  const [amount, setAmount] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen || !resource) return null;

  const maxAllocation =
    action === "allocate"
      ? resource.total - resource.allocated
      : resource.allocated;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const numAmount = parseFloat(amount);

    // Validation
    if (isNaN(numAmount) || numAmount <= 0) {
      setError("Please enter a valid positive number");
      return;
    }

    if (numAmount > maxAllocation) {
      setError(
        `Cannot ${action} more than ${maxAllocation.toLocaleString()} ${
          resource.unit
        }`
      );
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await onSubmit({
        resourceId: resource.id,
        action,
        amount: numAmount,
        unit: resource.unit,
      });

      if (result.success) {
        setAmount("");
        onClose();
      } else {
        setError(result.message || "Operation failed");
      }
    } catch (err) {
      setError("An unexpected error occurred");
    } finally {
      setIsSubmitting(false);
    }
  };

  const getRecommendedAmounts = () => {
    const percentages = [10, 25, 50];
    return percentages
      .map((pct) => {
        const value = Math.floor((maxAllocation * pct) / 100);
        return { percentage: pct, value };
      })
      .filter((item) => item.value > 0);
  };

  const utilizationAfterChange =
    action === "allocate"
      ? ((resource.allocated + parseFloat(amount || "0")) / resource.total) *
        100
      : ((resource.allocated - parseFloat(amount || "0")) / resource.total) *
        100;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-background/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-card rounded-lg border border-default shadow-lg max-w-md w-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-default">
            <h2 className="text-xl font-semibold text-card-foreground">
              {action === "allocate" ? "Allocate" : "Deallocate"} Resource
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-muted rounded-lg transition-colors"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Content */}
          <form onSubmit={handleSubmit} className="p-6">
            {/* Resource Info */}
            <div className="mb-6 p-4 bg-muted/30 rounded-lg">
              <h3 className="font-medium text-card-foreground mb-2">
                {resource.name}
              </h3>
              <div className="text-sm space-y-1">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    Current allocation:
                  </span>
                  <span className="font-medium">
                    {resource.allocated.toLocaleString()} /{" "}
                    {resource.total.toLocaleString()} {resource.unit}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    Available to {action}:
                  </span>
                  <span className="font-medium text-primary">
                    {maxAllocation.toLocaleString()} {resource.unit}
                  </span>
                </div>
              </div>
            </div>

            {/* Amount Input */}
            <div className="mb-4">
              <label
                htmlFor="amount"
                className="block text-sm font-medium text-card-foreground mb-2"
              >
                Amount to {action} ({resource.unit})
              </label>
              <input
                type="number"
                id="amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                min="0"
                max={maxAllocation}
                step="any"
                placeholder={`Enter amount (max: ${maxAllocation.toLocaleString()})`}
                className="w-full px-3 py-2 border border-default rounded-md bg-background text-card-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              />
            </div>

            {/* Quick Actions */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-card-foreground mb-2">
                Quick actions
              </label>
              <div className="flex space-x-2">
                {getRecommendedAmounts().map(({ percentage, value }) => (
                  <button
                    key={percentage}
                    type="button"
                    onClick={() => setAmount(value.toString())}
                    className="px-3 py-1 text-xs border border-default rounded-md hover:bg-muted transition-colors"
                  >
                    {percentage}% ({value.toLocaleString()})
                  </button>
                ))}
              </div>
            </div>

            {/* Preview */}
            {amount &&
              parseFloat(amount) > 0 &&
              parseFloat(amount) <= maxAllocation && (
                <div className="mb-4 p-3 bg-primary/5 border border-primary/20 rounded-lg">
                  <h4 className="text-sm font-medium text-card-foreground mb-2">
                    Preview
                  </h4>
                  <div className="text-sm space-y-1">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        New allocation:
                      </span>
                      <span className="font-medium">
                        {action === "allocate"
                          ? (
                              resource.allocated + parseFloat(amount)
                            ).toLocaleString()
                          : (
                              resource.allocated - parseFloat(amount)
                            ).toLocaleString()}{" "}
                        {resource.unit}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        Utilization:
                      </span>
                      <span
                        className={`font-medium ${
                          utilizationAfterChange >= 90
                            ? "text-red-600"
                            : utilizationAfterChange >= 70
                            ? "text-yellow-600"
                            : "text-green-600"
                        }`}
                      >
                        {utilizationAfterChange.toFixed(1)}%
                      </span>
                    </div>
                  </div>
                </div>
              )}

            {/* Error */}
            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-800">{error}</p>
              </div>
            )}

            {/* Actions */}
            <div className="flex space-x-3">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2 border border-default text-card-foreground rounded-md hover:bg-muted transition-colors"
                disabled={isSubmitting}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={
                  isSubmitting ||
                  !amount ||
                  parseFloat(amount) <= 0 ||
                  parseFloat(amount) > maxAllocation
                }
                className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-foreground mr-2"></div>
                    Processing...
                  </div>
                ) : (
                  `${action === "allocate" ? "Allocate" : "Deallocate"} ${
                    amount ? parseFloat(amount).toLocaleString() : ""
                  } ${resource.unit}`
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AllocationModal;
