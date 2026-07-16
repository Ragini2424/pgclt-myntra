export type FestivalInfo = {
  festival: string;
  dateRange: string;
  culturalNote: string;
};

const festivalCache = new Map<string, FestivalInfo>();
const LLM_TIMEOUT_MS = 3000;

// Prompt sent to the LLM. This is intentionally strict about JSON-only output.
export const FESTIVAL_LOOKUP_PROMPT = `You are a factual assistant that returns only the single most relevant regional festival happening now or within the next 30 days in the given Indian state.

Current date in India: {{currentDate}}
State: {{state}}

Return strict JSON only with the exact fields:
{
  "festival": "<festival name>",
  "dateRange": "<start date to end date>",
  "culturalNote": "<a concise note about why this festival matters in this state>"
}

Do not include markdown fences, explanation text, or any extra fields. If the state has no regional festival within 30 days, return the most culturally significant upcoming celebration in that state.`;

const fallbackFestivalByState: Record<string, FestivalInfo> = {
  Bihar: {
    festival: 'Chhath Puja',
    dateRange: 'Late October to early November',
    culturalNote: 'Chhath is Bihar’s most important harvest festival, honoring the sun and local river traditions.',
  },
  'Tamil Nadu': {
    festival: 'Pongal',
    dateRange: 'Mid January',
    culturalNote: 'Pongal is the Tamil harvest festival celebrated with rice dishes, kolam, and gratitude for the sun.',
  },
  Karnataka: {
    festival: 'Ugadi',
    dateRange: 'Late March to early April',
    culturalNote: 'Ugadi marks the Kannada new year and is celebrated with traditional meals and temple visits.',
  },
  'Andhra Pradesh': {
    festival: 'Ugadi',
    dateRange: 'Late March to early April',
    culturalNote: 'Ugadi is the Andhra new year, celebrated with special foods and family gatherings.',
  },
  Punjab: {
    festival: 'Baisakhi',
    dateRange: 'Mid April',
    culturalNote: 'Baisakhi is Punjab’s harvest festival and is celebrated with bhangra, gurdwara visits, and community feasts.',
  },
};

function normalizeState(state: string) {
  return state.trim().replace(/\s+/g, ' ');
}

function stripMarkdownAndText(raw: string) {
  const withoutFences = raw.replace(/```(?:json)?/gi, '').trim();
  const firstBrace = withoutFences.indexOf('{');
  const lastBrace = withoutFences.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace !== -1) {
    return withoutFences.slice(firstBrace, lastBrace + 1);
  }
  return withoutFences;
}

function validateFestivalInfo(value: any): value is FestivalInfo {
  return (
    typeof value === 'object' &&
    value !== null &&
    typeof value.festival === 'string' &&
    value.festival.trim().length > 0 &&
    typeof value.dateRange === 'string' &&
    value.dateRange.trim().length > 0 &&
    typeof value.culturalNote === 'string' &&
    value.culturalNote.trim().length > 0
  );
}

async function parseFestivalJson(raw: string): Promise<FestivalInfo> {
  const jsonText = stripMarkdownAndText(raw);
  try {
    const parsed = JSON.parse(jsonText);
    if (validateFestivalInfo(parsed)) {
      return parsed;
    }
  } catch (error) {
    // fall through to error below
  }
  throw new Error('Unable to parse festival JSON from LLM response');
}

async function callGroqFestivalLookup(state: string): Promise<FestivalInfo> {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    throw new Error('Missing GROQ API key');
  }

  const currentDate = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
  const prompt = FESTIVAL_LOOKUP_PROMPT.replace('{{currentDate}}', currentDate).replace('{{state}}', state);

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), LLM_TIMEOUT_MS);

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
        max_tokens: 500,
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`Groq API returned ${response.status}`);
    }

    const body = (await response.json()) as any;
    const content = body?.choices?.[0]?.message?.content ?? body?.completion ?? '';
    return parseFestivalJson(String(content));
  } finally {
    clearTimeout(timeout);
  }
}

export async function getRelevantFestival(state: string): Promise<FestivalInfo> {
  const normalizedState = normalizeState(state);
  const currentMonth = new Date().getMonth() + 1;
  const cacheKey = `${normalizedState}-${currentMonth}`;

  const cached = festivalCache.get(cacheKey);
  if (cached) {
    return cached;
  }

  try {
    const festivalInfo = await callGroqFestivalLookup(normalizedState);
    festivalCache.set(cacheKey, festivalInfo);
    return festivalInfo;
  } catch (error) {
    const fallback = fallbackFestivalByState[normalizedState];
    if (fallback) {
      return fallback;
    }
    throw error;
  }
}
