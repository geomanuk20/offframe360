import { useEffect, useState } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import api from '../services/api';

const categories = [
  'All',
  'Videography',
  'Digital Marketing',
  'Meta Ads',
  'Branding & Graphic Design',
  'Video Editing',
  'Web Development',
];

export default function Portfolio() {
  const [items, setItems] = useState([]);
  const [activeCat, setActiveCat] = useState('All');
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    api
      .get('/public/portfolios', { params: activeCat === 'All' ? {} : { category: activeCat } })
      .then((res) => setItems(res.data))
      .catch(() => {});
  }, [activeCat]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D5FA38]">
        Our Portfolio
      </p>
      <h1 className="mt-3 font-display text-4xl font-extrabold text-white sm:text-6xl">
        Work That Moves Culture &amp; Metrics
      </h1>

      <div className="mt-8 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCat(cat)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
              activeCat === cat
                ? 'bg-[#D5FA38] text-[#101010]'
                : 'border border-white/10 bg-[#252525]/60 text-zinc-300 hover:border-white/30'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item._id}
            onClick={() => setSelected(item)}
            className="group cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-[#252525]/40 transition hover:border-[#D5FA38]/50"
          >
            <div className="relative h-56 overflow-hidden">
              <img
                src={item.thumbnail}
                alt={item.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute top-3 left-3 rounded-full bg-[#101010]/85 px-3 py-1 text-[11px] font-semibold text-[#D5FA38]">
                {item.category}
              </span>
            </div>
            <div className="p-5">
              <p className="text-xs text-zinc-400">{item.client}</p>
              <h3 className="mt-1 flex items-center justify-between font-display text-lg font-bold text-white group-hover:text-[#D5FA38]">
                {item.title}
                <ArrowUpRight className="h-4 w-4" />
              </h3>
              <p className="mt-2 line-clamp-2 text-xs text-zinc-400">{item.summary}</p>
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#101010] p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-semibold text-[#D5FA38]">{selected.category}</span>
                <h2 className="mt-1 font-display text-2xl font-bold text-white">{selected.title}</h2>
                <p className="text-xs text-zinc-400">Client: {selected.client}</p>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="rounded-lg bg-[#252525] p-1.5 text-zinc-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <img
              src={selected.thumbnail}
              alt={selected.title}
              className="mt-4 h-64 w-full rounded-xl object-cover"
            />
            <p className="mt-4 text-sm leading-relaxed text-zinc-300">{selected.summary}</p>
            <div className="mt-5">
              <h4 className="font-display text-sm font-bold text-white">Key Outcomes</h4>
              <ul className="mt-2 space-y-1.5 text-sm text-[#D5FA38]">
                {(selected.results || []).map((r) => (
                  <li key={r}>• {r}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
