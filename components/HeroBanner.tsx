export function HeroBanner({ city, cityConfig }: { city: string; cityConfig: Record<string, { title: string; subtitle: string; image: string }> }) {
  const current = cityConfig[city];

  return (
    <section className="relative overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_20px_60px_-25px_rgba(0,0,0,0.25)]">
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-900/40 to-transparent" />
      <img
        src={current.image}
        alt={current.title}
        className="h-72 w-full object-cover md:h-80"
      />
      <div className="absolute inset-0 flex items-end">
        <div className="p-6 text-white md:p-8 lg:p-10">
          <p className="mb-3 inline-flex rounded-full bg-[#FF3F6C] px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em]">
            Myntra Bharat
          </p>
          <h1 className="max-w-2xl text-3xl font-bold leading-tight md:text-4xl">{current.title}</h1>
          <p className="mt-3 max-w-xl text-sm text-slate-200 md:text-base">{current.subtitle}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button className="rounded-full bg-[#FF3F6C] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#e62f5f]">
              Shop now
            </button>
            <button className="rounded-full border border-white/70 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm">
              View offers
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
