const ServersLoading = () => {
  return (
    <div className="space-y-6 p-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="bg-card rounded-lg p-4 border border-default animate-pulse"
          >
            <div className="flex items-center">
              <div className="p-2 bg-muted rounded-lg">
                <div className="w-6 h-6 bg-muted-foreground/20 rounded"></div>
              </div>
              <div className="ml-4 flex-1">
                <div className="h-4 bg-muted rounded w-20 mb-2"></div>
                <div className="h-6 bg-muted rounded w-12"></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-card rounded-lg p-4 border border-default animate-pulse">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div className="flex-1 lg:max-w-md">
            <div className="h-10 bg-muted rounded-md"></div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="h-10 w-32 bg-muted rounded-md"></div>
            <div className="h-10 w-24 bg-muted rounded-md"></div>
          </div>
        </div>
      </div>

      <div className="bg-card rounded-lg border border-default">
        <div className="p-4 border-b border-default">
          <div className="h-6 bg-muted rounded w-32 animate-pulse"></div>
        </div>
        <div className="p-4 space-y-4">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="flex items-center space-x-4 p-4 border border-default rounded-lg animate-pulse"
            >
              <div className="w-3 h-3 bg-muted rounded-full"></div>

              <div className="flex-1 space-y-2">
                <div className="flex items-center space-x-3">
                  <div className="h-5 bg-muted rounded w-32"></div>
                  <div className="h-4 bg-muted rounded w-16"></div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="h-4 bg-muted rounded w-20"></div>
                  <div className="h-4 bg-muted rounded w-24"></div>
                  <div className="h-4 bg-muted rounded w-16"></div>
                </div>
              </div>

              <div className="hidden md:flex items-center space-x-6">
                <div className="text-center">
                  <div className="h-4 bg-muted rounded w-12 mb-1"></div>
                  <div className="h-3 bg-muted rounded w-8"></div>
                </div>
                <div className="text-center">
                  <div className="h-4 bg-muted rounded w-12 mb-1"></div>
                  <div className="h-3 bg-muted rounded w-8"></div>
                </div>
                <div className="text-center">
                  <div className="h-4 bg-muted rounded w-12 mb-1"></div>
                  <div className="h-3 bg-muted rounded w-8"></div>
                </div>
              </div>

              <div className="flex space-x-2">
                <div className="h-8 w-16 bg-muted rounded"></div>
                <div className="h-8 w-16 bg-muted rounded"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServersLoading;
