import { useMemo } from 'react';

export const STATE_CITY_MAP: Record<string, string[]> = {
  NCR: ['Delhi', 'Gurgaon', 'Noida'],
  Uttar: ['Agra', 'Lucknow', 'Merrut'],
  Haryana: ['Karnal', 'Panipat'],
  Rajasthan: ['Jaipur', 'Jaiselmer'],
};

export const STATES = Object.keys(STATE_CITY_MAP);

interface Props {
  state: string;
  city: string;
  onStateChange: (state: string) => void;
  onCityChange: (city: string) => void;
}

export default function DependentStateCity({ state, city, onStateChange, onCityChange }: Props) {
  const cities = useMemo(() => STATE_CITY_MAP[state] ?? [], [state]);
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <label className="block text-sm">
        <span className="block font-medium text-slate-700">State</span>
        <select
          data-testid="pf-state"
          value={state}
          onChange={(e) => {
            onStateChange(e.target.value);
            onCityChange('');
          }}
          className="mt-1 block w-full rounded-md border-slate-300 bg-white px-3 py-2 text-sm shadow-sm"
        >
          <option value="">Select State</option>
          {STATES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </label>
      <label className="block text-sm">
        <span className="block font-medium text-slate-700">City</span>
        <select
          data-testid="pf-city"
          value={city}
          disabled={!state}
          onChange={(e) => onCityChange(e.target.value)}
          className="mt-1 block w-full rounded-md border-slate-300 bg-white px-3 py-2 text-sm shadow-sm disabled:bg-slate-100"
        >
          <option value="">Select City</option>
          {cities.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
