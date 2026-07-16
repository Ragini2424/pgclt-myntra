import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const query = url.searchParams.get('query')?.trim();

  if (!query) {
    return NextResponse.json({ suggestions: [] });
  }

  const endpoint = `https://nominatim.openstreetmap.org/search?city=${encodeURIComponent(query)}&country=India&format=json&addressdetails=1&limit=8`;
  const response = await fetch(endpoint, {
    headers: {
      'User-Agent': 'Myntra Clone / city autocomplete',
      Accept: 'application/json',
    },
    cache: 'no-store',
  });

  if (!response.ok) {
    return NextResponse.json({ suggestions: [] });
  }

  const results = (await response.json()) as Array<{
    display_name?: string;
    type?: string;
    address?: { city?: string; town?: string; village?: string; state?: string };
  }>;

  const suggestions = results
    .map((result) => result.address?.city || result.address?.town || result.address?.village)
    .filter((value): value is string => Boolean(value))
    .map((value) => value.trim())
    .filter((value, index, self) => self.indexOf(value) === index)
    .slice(0, 8);

  return NextResponse.json({ suggestions });
}
