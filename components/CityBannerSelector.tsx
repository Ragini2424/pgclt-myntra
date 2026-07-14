export function CityBannerSelector({ city, onSelectCity, cityConfig }: { city: string; onSelectCity: (city: string) => void; cityConfig: Record<string, { title: string; subtitle: string; image: string }> }) {
  return (
    <div className="flex items-center gap-3">
      <label className="text-sm font-medium text-slate-600" htmlFor="city">
        Explore city
      </label>
      <select
        id="city"
        value={city}
        onChange={(event) => onSelectCity(event.target.value)}
        className="rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700 outline-none transition focus:border-[#FF3F6C]"
      >
        {Object.keys(cityConfig).map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}
