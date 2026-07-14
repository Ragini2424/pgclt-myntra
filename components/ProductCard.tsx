import Image from 'next/image';

export function ProductCard({ product }: { product: any }) {
  return (
    <article className="rounded-2xl border border-orange-100 bg-orange-50/70 p-4 shadow-sm">
      <div className="relative h-48 overflow-hidden rounded-xl">
        <Image
          src={product.image_url}
          alt={product.name}
          fill
          className="object-cover"
        />
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-slate-800">{product.name}</h3>
          <p className="mt-1 text-sm text-slate-600">{product.category} • {product.occasion}</p>
        </div>
        <div className="rounded-full bg-white px-3 py-1 text-sm font-semibold text-orange-600">
          ₹{product.price}
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {product.style_tags.slice(0, 3).map((tag: string) => (
          <span key={tag} className="rounded-full bg-orange-200 px-2.5 py-1 text-xs text-orange-900">
            {tag}
          </span>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between text-sm text-slate-600">
        <span className="rounded-full bg-amber-100 px-2.5 py-1 text-amber-800">{product.local_trending_tag}</span>
        <span>{product.local_purchase_count} sold</span>
      </div>
    </article>
  );
}
