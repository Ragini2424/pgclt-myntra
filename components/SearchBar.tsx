export function SearchBar({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
      <div>
        <h2 className="text-xl font-semibold text-slate-800">Find your fit</h2>
        <p className="text-sm text-slate-600">Try “kurta for shaadi” or “office wear for men” in Hinglish.</p>
      </div>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search by style, city or occasion"
        className="w-full rounded-2xl border border-orange-200 bg-orange-50 px-4 py-3 text-sm shadow-sm outline-none focus:border-orange-400 md:w-96"
      />
    </div>
  );
}
