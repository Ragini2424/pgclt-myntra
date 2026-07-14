"use client";

import { useMemo, useState } from 'react';
import catalogData from '@/data/catalog.json';
import { ProductCard } from '@/components/ProductCard';
import { CityBannerSelector } from '@/components/CityBannerSelector';
import { SearchBar } from '@/components/SearchBar';
import { parseIntent } from '@/lib/llm';

const catalog = catalogData as Array<{
  id: string;
  name: string;
  category: string;
  price: number;
  occasion: string;
  color: string;
  style_tags: string[];
  region_relevance: string[];
  image_url: string;
  local_purchase_count: number;
  local_trending_tag: string;
}>;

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
    <main className="min-h-screen bg-transparent p-4 md:p-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <section className="overflow-hidden rounded-3xl border border-orange-200 bg-white/90 shadow-xl">
          <CityBannerSelector city={city} onSelectCity={setCity} cityConfig={cityConfig} />
        </section>

        <section className="rounded-3xl border border-orange-200 bg-white/90 p-4 shadow-xl md:p-6">
          <SearchBar value={query} onChange={setQuery} />
          <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
