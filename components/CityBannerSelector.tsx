export function CityBannerSelector({ city, onSelectCity, cityConfig }: { city: string; onSelectCity: (city: string) => void; cityConfig: Record<string, { title: string; subtitle: string; image: string }> }) {
  return (
    <div className="flex flex-col gap-4 p-4 md:flex-row md:items-end md:justify-between md:p-6">
      <div className="max-w-xl">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">Myntra Bharat</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">{cityConfig[city].title}</h1>
        <p className="mt-2 text-base text-slate-600">{cityConfig[city].subtitle}</p>
      </div>
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-slate-700" htmlFor="city">Choose city</label>
        <select
          id="city"
          value={city}
          onChange={(event) => onSelectCity(event.target.value)}
          className="rounded-xl border border-orange-200 bg-white px-3 py-2 text-sm shadow-sm"
        >
          {Object.keys(cityConfig).map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
