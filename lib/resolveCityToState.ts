export async function resolveCityToState(city: string): Promise<string> {
  const trimmedCity = city.trim();
  if (!trimmedCity) {
    throw new Error('City is required');
  }

  const endpoint = `https://nominatim.openstreetmap.org/search?city=${encodeURIComponent(trimmedCity)}&country=India&format=json&addressdetails=1&limit=1`;
  const response = await fetch(endpoint, {
    headers: {
      'User-Agent': 'Myntra Clone / city-to-state resolver',
      Accept: 'application/json',
    },
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error(`City lookup failed with status ${response.status}`);
  }

  const results = (await response.json()) as Array<{ address?: { state?: string; state_district?: string; county?: string } }>;
  if (!results.length) {
    throw new Error(`City not found: ${trimmedCity}`);
  }

  const address = results[0].address ?? {};
  const state = address.state ?? address.state_district ?? address.county ?? '';
  if (!state) {
    throw new Error(`Could not resolve state for city: ${trimmedCity}`);
  }

  return state;
}
