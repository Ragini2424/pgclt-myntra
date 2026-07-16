export function CityBannerSelector({
  city,
  state,
  status,
  suggestions,
  onChangeCity,
  onSelectSuggestion,
}: {
  city: string;
  state?: string;
  status: 'idle' | 'loading' | 'loaded' | 'error';
  suggestions: string[];
  onChangeCity: (city: string) => void;
  onSelectSuggestion: (city: string) => void;
}) {
  return (
    <div className="relative w-full">
      <label className="text-sm font-medium text-slate-600" htmlFor="city">
        Explore city
      </label>
      <input
        id="city"
        value={city}
        onChange={(event) => onChangeCity(event.target.value)}
        placeholder="Type any Indian city"
        className="w-full rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700 outline-none transition focus:border-[#FF3F6C] focus:bg-white"
        autoComplete="off"
      />
      {suggestions.length > 0 && (
        <ul className="absolute z-10 mt-1 w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
          {suggestions.map((suggestion) => (
            <li
              key={suggestion}
              className="cursor-pointer px-4 py-2 text-sm text-slate-700 transition hover:bg-slate-100"
              onMouseDown={() => onSelectSuggestion(suggestion)}
            >
              {suggestion}
            </li>
          ))}
        </ul>
      )}
      <p className="mt-2 text-xs text-slate-500">
        {status === 'loading'
          ? 'Resolving state and festival copy...'
          : status === 'loaded'
          ? `${city.trim() || 'City'} · ${state}`
          : status === 'error' && city.trim()
          ? `Could not resolve state for “${city.trim()}”. Showing India-wide selections.`
          : 'Type a city to resolve its state and get localized festival copy.'}
      </p>
    </div>
  );
}
