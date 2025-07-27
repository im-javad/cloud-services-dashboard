export const getChangeColor = (type: string) => {
  switch (type) {
    case "increase":
      return "text-green-600";
    case "decrease":
      return "text-red-600";
    default:
      return "text-muted-foreground";
  }
};

export const getChangeIcon = (type: string) => {
  switch (type) {
    case "increase":
      return (
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M7 17l9.2-9.2M17 17V8M17 17H8"
          />
        </svg>
      );
    case "decrease":
      return (
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 7l-9.2 9.2M8 7v9m0-9h9"
          />
        </svg>
      );
    default:
      return null;
  }
};
