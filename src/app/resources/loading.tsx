const ResourcesLoading: React.FC = () => {
  return (
    <div className="space-y-6 p-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="h-8 bg-muted rounded w-64 mb-2 animate-pulse"></div>
          <div className="h-4 bg-muted rounded w-48 animate-pulse"></div>
        </div>

        <div className="flex items-center space-x-2 mt-4 lg:mt-0">
          <div className="h-4 bg-muted rounded w-10 animate-pulse"></div>
          <div className="h-8 w-20 bg-muted rounded animate-pulse"></div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="bg-card rounded-lg border border-default p-4 animate-pulse"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="h-4 bg-muted rounded w-24 mb-2"></div>
                <div className="h-8 bg-muted rounded w-16"></div>
              </div>
              <div className="p-3 bg-muted rounded-full">
                <div className="w-6 h-6 bg-muted-foreground/20 rounded"></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="bg-card rounded-lg border border-default overflow-hidden animate-pulse"
          >
            <div className="p-4 border-b border-default">
              <div className="flex items-center justify-between mb-2">
                <div className="h-5 bg-muted rounded w-32"></div>
                <div className="h-6 w-16 bg-muted rounded-full"></div>
              </div>
              <div className="h-4 bg-muted rounded w-24"></div>
            </div>

            <div className="p-4 space-y-4">
              <div className="space-y-3">
                {[...Array(3)].map((_, j) => (
                  <div key={j}>
                    <div className="flex justify-between items-center mb-1">
                      <div className="h-3 bg-muted rounded w-12"></div>
                      <div className="h-3 bg-muted rounded w-8"></div>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="h-2 bg-muted-foreground/30 rounded-full"
                        style={{ width: `${Math.random() * 80 + 10}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-default">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-muted rounded-full"></div>
                  <div className="h-3 bg-muted rounded w-16"></div>
                </div>
                <div className="h-3 bg-muted rounded w-12"></div>
              </div>
            </div>

            <div className="p-4 bg-muted/50 border-t border-default">
              <div className="flex space-x-2">
                <div className="h-8 bg-muted rounded flex-1"></div>
                <div className="h-8 bg-muted rounded flex-1"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResourcesLoading;
