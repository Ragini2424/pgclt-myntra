import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const searchParams = new URL(request.url).searchParams;
  const city = searchParams.get('city')?.trim();

  if (!city) {
    return NextResponse.json({ error: 'Missing city query parameter' }, { status: 400 });
  }

  const endpoint = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(city)}, India&country=India&format=json&addressdetails=1&limit=5`;

  const response = await fetch(endpoint, {
    headers: {
      'User-Agent': 'Myntra Clone / city-to-state resolver',
      Accept: 'application/json',
    },
    cache: 'no-store',
  });

  if (!response.ok) {
    return NextResponse.json({ error: 'Geocoding lookup failed' }, { status: response.status });
  }

  const results = (await response.json()) as Array<{
    address?: {
      state?: string;
      state_district?: string;
      county?: string;
      city?: string;
      town?: string;
      village?: string;
    };
    display_name?: string;
  }>;

  if (!results.length) {
    return NextResponse.json({ error: 'City not found' }, { status: 404 });
  }

  const matched = results.find((result) =>
    Boolean(result.address?.state || result.address?.state_district || result.address?.county)
  ) ?? results[0];
  const address = matched.address ?? {};
  const state = address.state ?? address.state_district ?? address.county ?? '';

  return NextResponse.json({ city, state, display_name: results[0].display_name ?? '' });
}
