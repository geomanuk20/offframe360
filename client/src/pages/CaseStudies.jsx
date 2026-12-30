import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, BarChart3 } from 'lucide-react';
import api from '../services/api';

export default function CaseStudies() {
  const [studies, setStudies] = useState([]);

  useEffect(() => {
    api
      .get('/public/portfolios', { params: { caseStudy: 'true' } })
      .then((res) => setStudies(res.data))
      .catch(() => {});
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D5FA38]">
        Proven Results
      </p>
      <h1 className="mt-3 font-display text-4xl font-extrabold text-white sm:text-6xl">
        Campaign Case Studies
      </h1>
      <p className="mt-4 max-w-2xl text-zinc-400">
        Deep dives into how creative production and performance advertising compound into measurable brand growth.
      </p>

      <div className="mt-12 space-y-8">
        {studies.map((cs) => (
          <div
            key={cs._id}
            className="grid gap-8 rounded-3xl border border-white/10 bg-[#252525]/45 p-6 lg:grid-cols-12 lg:p-8"
          >
            <div className="lg:col-span-5">
              <img
                src={cs.thumbnail}
                alt={cs.title}
                className="h-64 w-full rounded-2xl object-cover lg:h-full"
              />
            </div>
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D5FA38]">
                  <BarChart3 className="h-4 w-4" />
                  {cs.client} • {cs.category}
                </div>
                <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                  {cs.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">{cs.summary}</p>

                <div className="mt-6 grid grid-cols-3 gap-4">
                  <div className="rounded-xl border border-white/10 bg-[#101010] p-4">
                    <p className="text-[11px] uppercase text-zinc-400">Total Reach</p>
                    <p className="mt-1 font-display text-2xl font-extrabold text-[#D5FA38]">
                      {cs.metrics?.reach || '1M+'}
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#101010] p-4">
                    <p className="text-[11px] uppercase text-zinc-400">Ad ROAS</p>
                    <p className="mt-1 font-display text-2xl font-extrabold text-white">
                      {cs.metrics?.roas || '4.0x'}
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#101010] p-4">
                    <p className="text-[11px] uppercase text-zinc-400">Conv. Lift</p>
                    <p className="mt-1 font-display text-2xl font-extrabold text-[#D5FA38]">
                      {cs.metrics?.conversionLift || '+50%'}
                    </p>
                  </div>
                </div>

                <ul className="mt-5 space-y-1.5 text-sm text-zinc-300">
                  {(cs.results || []).map((r) => (
                    <li key={r}>✓ {r}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-white/10 pt-5">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#D5FA38] hover:underline"
                >
                  Replicate These Results for Your Brand <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
