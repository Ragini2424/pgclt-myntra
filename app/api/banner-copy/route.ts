import { NextResponse } from 'next/server';
import { resolveCityToState } from '@/lib/resolveCityToState';
import { getRelevantFestival } from '@/lib/festivalLookup';
import { generateBannerCopy } from '@/lib/bannerCopy';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const city = url.searchParams.get('city')?.trim();

  if (!city) {
    return NextResponse.json({ error: 'Missing city query parameter' }, { status: 400 });
  }

  try {
    const state = await resolveCityToState(city);
    const festival = await getRelevantFestival(state);
    const bannerCopy = await generateBannerCopy(city, state, festival);

    return NextResponse.json({ city, state, festival, bannerCopy });
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
