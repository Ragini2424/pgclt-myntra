import catalogData from '@/data/catalog.json';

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

export type ParsedIntent = {
  category?: string;
  occasion?: string;
  price_range?: string;
  gender?: string;
  tags: string[];
};

export function parseIntent(input: string): ParsedIntent {
  const text = input.toLowerCase();
  const category = text.includes('kurta') || text.includes('saree') || text.includes('anarkali') || text.includes('sherwani')
    ? 'ethnic wear'
    : text.includes('shirt') || text.includes('blazer') || text.includes('trouser') || text.includes('jeans')
      ? 'western wear'
      : text.includes('shoe') || text.includes('sandals') || text.includes('loafer') || text.includes('sneaker')
        ? 'footwear'
        : text.includes('jhumka') || text.includes('dupatta') || text.includes('earrings') || text.includes('accessory')
          ? 'accessories'
          : undefined;

  const occasion = text.includes('shaadi') || text.includes('wedding') || text.includes('wedding')
    ? 'wedding'
    : text.includes('festival') || text.includes('chhath') || text.includes('diwali')
      ? 'festival'
      : text.includes('office') || text.includes('work')
        ? 'office'
        : text.includes('daily') || text.includes('casual')
          ? 'daily'
          : undefined;

  const gender = text.includes('men') || text.includes('male') || text.includes('bhai')
    ? 'men'
    : text.includes('women') || text.includes('female') || text.includes('girl')
      ? 'women'
      : undefined;

  const price_range = text.includes('budget') || text.includes('cheap') || text.includes('sasta')
    ? 'low'
    : text.includes('premium') || text.includes('luxury')
      ? 'high'
      : undefined;

  const tags = Array.from(new Set([...(text.match(/\b(kurta|saree|dupatta|blazer|shirt|jhumka|sandal|loafer|sneaker|traditional|festive|formal|casual|comfort|luxury)\b/g) || [])]));

  return { category, occasion, price_range, gender, tags };
}

export async function describeImageWithVision(_imageUrl: string): Promise<string> {
  return 'A festive red kurta with embroidered detailing and a traditional look suitable for a wedding.';
}

export function rankMatches(input: string, city = 'Patna'): Array<typeof catalog[number]> {
  const parsed = parseIntent(input);
  const searchTokens = [parsed.category, parsed.occasion, parsed.gender, ...parsed.tags]
    .filter((token): token is string => Boolean(token))
    .map((token) => token.toLowerCase());

  return catalog
    .filter((item) => item.region_relevance.includes(city) || item.region_relevance.includes('India'))
    .map((item) => {
      const haystack = [
        item.name,
        item.category,
        item.occasion,
        item.color,
        item.style_tags.join(' '),
        item.local_trending_tag,
      ]
        .join(' ')
        .toLowerCase();

      const overlap = searchTokens.reduce((score, token) => score + (haystack.includes(token) ? 1 : 0), 0);
      return { item, overlap };
    })
    .sort((a, b) => b.overlap - a.overlap)
    .slice(0, 3)
    .map(({ item }) => item);
}
