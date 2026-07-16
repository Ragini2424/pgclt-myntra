import { NextResponse } from 'next/server';
import { getRelevantFestival } from '@/lib/festivalLookup';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const state = url.searchParams.get('state')?.trim();

  if (!state) {
    return NextResponse.json({ error: 'Missing state query parameter' }, { status: 400 });
  }

  try {
    const festival = await getRelevantFestival(state);
    return NextResponse.json({ festival });
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
