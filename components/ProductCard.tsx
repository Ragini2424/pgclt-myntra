import Image from 'next/image';

export function ProductCard({ product }: { product: any }) {
  const mrp = Math.round(product.price * 1.35);
  const discount = 20 + (product.price % 5);

  return (
    <article className="group overflow-hidden rounded-[20px] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-56 overflow-hidden bg-slate-100">
        <button className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-lg text-slate-600 shadow-sm transition hover:text-[#FF3F6C]">
          ♥
        </button>
        <span className="absolute left-3 top-3 z-10 rounded-full bg-[#FF3F6C] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-white">
          Sale
        </span>
        <Image
          src={product.image_url}
          alt={product.name}
          fill
          className="object-cover transition duration-300 group-hover:scale-105"
        />
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-sm font-semibold text-slate-900">{product.name}</p>
            <p className="mt-1 text-sm font-medium text-slate-500">{product.category}</p>
          </div>
          <span className="rounded-full bg-[#FFF0F4] px-2.5 py-1 text-[11px] font-semibold text-[#FF3F6C]">
            {discount}% off
          </span>
        </div>
        <div className="mt-3 flex items-center gap-2">
          <span className="text-base font-bold text-slate-900">₹{product.price}</span>
          <span className="text-sm text-slate-400 line-through">₹{mrp}</span>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {product.style_tags.slice(0, 2).map((tag: string) => (
            <span key={tag} className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] text-slate-600">
              {tag}
            </span>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between text-sm text-slate-500">
          <span>{product.local_purchase_count} sold</span>
          <span className="font-medium text-[#FF3F6C]">{product.local_trending_tag}</span>
        </div>
      </div>
    </article>
  );
}
