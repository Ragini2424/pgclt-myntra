"use client";

import { useMemo, useState } from 'react';
import { ProductCard } from '@/components/ProductCard';
import { CityBannerSelector } from '@/components/CityBannerSelector';
import { SearchBar } from '@/components/SearchBar';
import { HeroBanner } from '@/components/HeroBanner';
import { parseIntent } from '@/lib/llm';
import { getAllProducts } from '@/lib/catalog';

const catalog = getAllProducts();

const cityConfig: Record<string, { title: string; subtitle: string; image: string }> = {
  Patna: {
    title: 'Festive picks for Patna',
    subtitle: 'Chhath-ready ethnic wear and festive accessories made for local celebrations.',
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80',
  },
  Coimbatore: {
    title: 'Everyday comfort in Coimbatore',
    subtitle: 'Lightweight styles for long days and city outings.',
    image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80',
  },
  Belgaum: {
    title: 'Smart style for Belgaum',
    subtitle: 'Office-ready looks with a touch of celebration for weekends.',
    image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80',
  },
  Vizag: {
    title: 'Coastal chic in Vizag',
    subtitle: 'Bright colors and breezy silhouettes for the seaside mood.',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80',
  },
};

export default function HomePage() {
  const [city, setCity] = useState('Patna');
  const [query, setQuery] = useState('');

  const filteredProducts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    let baseProducts = catalog.filter((product) =>
      product.region_relevance.includes(city) || product.region_relevance.includes('India')
    );

    if (!normalized) return baseProducts;

    const parsed = parseIntent(normalized);
    const searchTokens = [parsed.category, parsed.occasion, parsed.gender, ...parsed.tags].filter(
      (token): token is string => Boolean(token)
    );

    return baseProducts.filter((product) => {
      const haystack = [
        product.name,
        product.category,
        product.occasion,
        product.color,
        product.style_tags.join(' '),
        product.local_trending_tag,
      ]
        .join(' ')
        .toLowerCase();

      return searchTokens.every((token) => haystack.includes(token.toLowerCase()));
    });
  }, [city, query]);

  return (
    <main className="min-h-screen bg-[#f7f7f8] text-slate-800">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-3 py-4 md:px-6 md:py-6 lg:px-8">
        <header className="rounded-[24px] border border-slate-200 bg-white px-4 py-4 shadow-sm md:px-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FF3F6C] text-lg font-bold text-white">
                M
              </div>
              <div>
                <p className="text-lg font-semibold tracking-tight">Myntra Bharat</p>
                <p className="text-sm text-slate-500">Style for every city</p>
              </div>
            </div>

            <nav className="flex flex-wrap items-center justify-center gap-3 text-sm font-medium text-slate-600">
              {['Men', 'Women', 'Kids', 'Home & Living', 'Beauty'].map((tab) => (
                <a key={tab} href="#" className="rounded-full px-3 py-2 transition hover:bg-slate-100 hover:text-slate-900">
                  {tab}
                </a>
              ))}
            </nav>

            <div className="flex flex-1 items-center gap-2 lg:max-w-xl">
              <div className="flex-1">
                <SearchBar value={query} onChange={setQuery} />
              </div>
              <button className="rounded-full border border-slate-200 p-2 text-slate-600 transition hover:border-[#FF3F6C] hover:text-[#FF3F6C]">
                ♥
              </button>
              <button className="rounded-full border border-slate-200 p-2 text-slate-600 transition hover:border-[#FF3F6C] hover:text-[#FF3F6C]">
                🛍
              </button>
            </div>
          </div>
        </header>

        <HeroBanner city={city} cityConfig={cityConfig} />

        <section className="rounded-[24px] border border-slate-200 bg-white p-4 shadow-sm md:p-6">
          <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#FF3F6C]">Curated for you</p>
              <h2 className="mt-1 text-2xl font-semibold text-slate-900">Trending picks in {city}</h2>
            </div>
            <CityBannerSelector city={city} onSelectCity={setCity} cityConfig={cityConfig} />
          </div>

          <div className="mt-2 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
