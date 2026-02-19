"use client";

interface EnergyLevelProps {
  value: number;
  onChange: (value: number) => void;
}

const ENERGY_LABELS = ["Very Low", "Low", "Moderate", "High", "Very High"];

export function EnergyLevel({ value, onChange }: EnergyLevelProps) {
  return (
    <div className="flex gap-2">
      {[1, 2, 3, 4, 5].map((level) => (
        <button
          key={level}
          type="button"
          onClick={() => onChange(level)}
          className={`flex-1 rounded-lg border-2 px-3 py-2 text-sm font-medium transition-all ${
            level === value
              ? "border-emerald-500 bg-emerald-500 text-white"
              : "border-gray-200 bg-white text-gray-600 hover:border-emerald-300"
          }`}
        >
          {level}
          <div className="text-xs font-normal mt-0.5">{ENERGY_LABELS[level - 1]}</div>
        </button>
      ))}
    </div>
  );
}
