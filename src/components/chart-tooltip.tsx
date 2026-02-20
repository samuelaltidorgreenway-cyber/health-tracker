interface ChartTooltipProps {
  active?: boolean;
  payload?: Array<{ name: string; value: number; unit?: string }>;
  label?: string;
  formatter?: (value: number, name: string) => [string, string];
}

export function ChartTooltip({ active, payload, label, formatter }: ChartTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div className="rounded-lg border border-emerald-200 dark:border-emerald-800 bg-white dark:bg-gray-800 px-3 py-2 shadow-lg">
      <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">{label}</p>
      {payload.map((item, i) => {
        const [displayValue, displayName] = formatter
          ? formatter(item.value, item.name)
          : [`${item.value}`, item.name];
        return (
          <p key={i} className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
            {displayName}: {displayValue}
          </p>
        );
      })}
    </div>
  );
}
