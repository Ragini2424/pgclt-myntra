import catalogData from '@/data/catalog.json';

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: 'ethnic wear' | 'western wear' | 'footwear' | 'accessories';
  price: number;
  mrp: number;
  occasion: 'wedding' | 'festival' | 'daily' | 'office';
  color: string;
  gender: 'male' | 'female' | 'unisex';
  style_tags: string[];
  region_relevance: string[];
  image_url: string;
  local_purchase_count: number;
  local_trending_tag: string;
}

export function getAllProducts(): Product[] {
  return catalogData as Product[];
}
