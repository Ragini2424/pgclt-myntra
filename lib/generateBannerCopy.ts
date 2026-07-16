import { FestivalInfo } from '@/lib/festivalLookup';

export type BannerCopy = {
  headline: string;
  subtext: string;
};

const BANNER_COPY_PROMPT = `You are a helpful copywriter.

Using the values below, generate a short, upbeat banner headline and supporting subtext for a fashion storefront.

City: {{city}}
State: {{state}}
Festival: {{festivalName}}
Festival date range: {{dateRange}}
Festival cultural note: {{culturalNote}}

Return strict JSON only with the exact fields:
{
  "headline": "<one strong sentence or phrase>",
  "subtext": "<one or two supporting sentences that mention the festival, state, or region>"
}

Do not include markdown fences, surrounding explanation text, or any extra fields.`;

const BANNER_TIMEOUT_MS = 3000;

function stripMarkdownAndText(raw: string) {
  const withoutFences = raw.replace(/```(?:json)?/gi, '').trim();
  const firstBrace = withoutFences.indexOf('{');
  const lastBrace = withoutFences.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace !== -1) {
    return withoutFences.slice(firstBrace, lastBrace + 1);
  }
  return withoutFences;
}

function validateBannerCopy(value: any): value is BannerCopy {
  return (
    typeof value === 'object' &&
    value !== null &&
    typeof value.headline === 'string' &&
    value.headline.trim().length > 0 &&
    typeof value.subtext === 'string' &&
    value.subtext.trim().length > 0
  );
}

async function parseBannerCopy(raw: string): Promise<BannerCopy> {
  const jsonText = stripMarkdownAndText(raw);
  try {
    const parsed = JSON.parse(jsonText);
    if (validateBannerCopy(parsed)) {
      return parsed;
    }
  } catch (error) {
    // fall through to fallback
  }
  throw new Error('Unable to parse banner copy JSON from LLM response');
}

async function callGroqBannerCopy(city: string, state: string, festival: FestivalInfo): Promise<BannerCopy> {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    throw new Error('Missing GROQ API key');
  }

  const prompt = BANNER_COPY_PROMPT
    .replace('{{city}}', city)
    .replace('{{state}}', state)
    .replace('{{festivalName}}', festival.festival)
    .replace('{{dateRange}}', festival.dateRange)
    .replace('{{culturalNote}}', festival.culturalNote);

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), BANNER_TIMEOUT_MS);

  try {
    const response = await fetch(process.env.GROQ_API_URL ?? 'https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 400,
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`Groq API returned ${response.status}`);
    }

    const body = (await response.json()) as any;
    const content = body?.choices?.[0]?.message?.content ?? body?.completion ?? '';
    return parseBannerCopy(String(content));
  } finally {
    clearTimeout(timeout);
  }
}

function fallbackBannerCopy(city: string, state: string, festival: FestivalInfo): BannerCopy {
  return {
    headline: `${festival.festival} style for ${city}, ${state}`,
    subtext: `${festival.festival} is coming up ${festival.dateRange}. Explore curated looks inspired by this celebration and local traditions.`,
  };
}

export async function generateBannerCopy({ city, state, festival }: { city: string; state: string; festival: FestivalInfo }): Promise<BannerCopy> {
  try {
    return await callGroqBannerCopy(city, state, festival);
  } catch {
    return fallbackBannerCopy(city, state, festival);
  }
}
