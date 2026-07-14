import { NextRequest, NextResponse } from 'next/server';
import { describeImageWithVision, rankMatches } from '@/lib/llm';

export async function POST(request: NextRequest) {
  try {
    const payload = await request.json();
    const message = payload?.message || payload?.Body || '';
    const mediaUrl = payload?.MediaUrl0 || payload?.mediaUrl0;
    const from = payload?.From || 'demo-user';

    let reply = '';

    if (mediaUrl) {
      const description = await describeImageWithVision(mediaUrl);
      const recommendations = rankMatches(description, 'Patna');
      reply = `Hi! I saw a ${description}. Top picks for you:\n${recommendations
        .map((item, index) => `${index + 1}. ${item.name} — ₹${item.price} (${item.occasion}, ${item.color})`)
        .join('\n')}`;
    } else {
      const text = typeof message === 'string' ? message : message?.body || '';
      const recommendations = rankMatches(text, 'Patna');
      reply = `Hi! Based on "${text}", here are top matches:\n${recommendations
        .map((item, index) => `${index + 1}. ${item.name} — ₹${item.price} (${item.occasion}, ${item.color})`)
        .join('\n')}`;
    }

    return NextResponse.json({
      ok: true,
      from,
      reply,
    });
  } catch (error) {
    return NextResponse.json({ ok: false, error: String(error) }, { status: 500 });
  }
}
