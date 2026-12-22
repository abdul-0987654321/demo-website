import { useMemo, useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { PageHead, MissingSoftware, FinalCta } from '../components/Shared';
import { go, useReveal } from '../lib/hooks';
import { getCategories } from '../lib/seed';

export default function Products({ products, settings, category }) {
  const [sort, setSort] = useState('popular');
  const allCats = getCategories(settings);
  const cat = allCats.find((c) => c.id === category);
  const tabs = [{ id: 'all', label: 'All' }, ...allCats.filter((c) => products.some((p) => p.category === c.id))];
  const activeId = cat ? cat.id : 'all';

  const shown = useMemo(() => {
    const list = cat ? products.filter((p) => p.category === cat.id) : [...products];
    if (sort === 'low') list.sort((a, b) => a.price - b.price);
    else if (sort === 'high') list.sort((a, b) => b.price - a.price);
    else if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
    else list.sort((a, b) => (a.sort || 0) - (b.sort || 0));
    return list;
  }, [products, cat, sort]);

  const ref = useReveal([activeId, sort]);

  return (
    <>
      <PageHead
        eyebrow={cat ? 'Category' : 'Catalog'}
        title={cat ? cat.label : 'All'}
        accent={cat ? '' : 'products'}
        lead={cat ? cat.blurb : 'Every licence we stock, genuine and delivered with a warranty.'}
      />

      <section className="pb-24 md:pb-32">
        <div className="shell">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="no-scrollbar -mx-6 flex gap-2 overflow-x-auto px-6 pb-1 lg:mx-0 lg:flex-wrap lg:px-0">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  onClick={() => go(t.id === 'all' ? '/products' : `/products/${t.id}`)}
                  aria-pressed={activeId === t.id}
                  className={`min-h-[44px] shrink-0 rounded-full px-4 py-2.5 text-sm font-semibold transition ${activeId === t.id ? 'bg-gradient-to-r from-accent-soft to-accent-deep text-white shadow-lg shadow-accent/20' : 'bg-white/5 text-slate-300 ring-1 ring-white/10 hover:bg-white/10 hover:text-white'}`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <label className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl border border-white/12 bg-white/[.04] px-3.5 py-2.5 transition hover:border-accent-soft/40 hover:bg-white/[.08]">
              <SlidersHorizontal size={15} className="text-slate-400" />
              <span className="sr-only">Sort products</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)} className="bg-transparent text-sm text-white outline-none">
                <option value="popular" className="bg-[#0B1220]">Most popular</option>
                <option value="low" className="bg-[#0B1220]">Price: low to high</option>
                <option value="high" className="bg-[#0B1220]">Price: high to low</option>
                <option value="name" className="bg-[#0B1220]">Name A–Z</option>
              </select>
            </label>
          </div>

          <p className="mt-6 text-sm text-slate-500">{shown.length} product{shown.length === 1 ? '' : 's'}</p>

          <div ref={ref} key={`${activeId}-${sort}`} className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {shown.map((p, i) => <ProductCard key={p.id} product={p} settings={settings} index={i} />)}
          </div>

          {!shown.length && <p className="mt-10 rounded-2xl border border-dashed border-white/15 p-12 text-center text-slate-500">No products in this category yet.</p>}
        </div>
      </section>

      <MissingSoftware settings={settings} />
      <FinalCta settings={settings} />
    </>
  );
}
