export function SkeletonCard() {
  return (
    <div className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 animate-pulse">
      <div className="h-4 w-1/3 rounded bg-gray-200 dark:bg-gray-700 mb-4" />
      <div className="space-y-3">
        <div className="h-3 w-full rounded bg-gray-200 dark:bg-gray-700" />
        <div className="h-3 w-2/3 rounded bg-gray-200 dark:bg-gray-700" />
        <div className="h-3 w-1/2 rounded bg-gray-200 dark:bg-gray-700" />
      </div>
    </div>
  );
}

export function SkeletonChart() {
  return (
    <div className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 animate-pulse">
      <div className="h-4 w-1/4 rounded bg-gray-200 dark:bg-gray-700 mb-4" />
      <div className="h-[250px] rounded bg-gray-100 dark:bg-gray-700" />
    </div>
  );
}
