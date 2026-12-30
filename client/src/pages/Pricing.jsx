import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import api from '../services/api';
import RevenueCalculator from '../components/RevenueCalculator';

export default function Pricing() {
  const [packages, setPackages] = useState([]);

  useEffect(() => {
    api.get('/public/packages').then((res) => setPackages(res.data)).catch(() => {});
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D5FA38]">
          Service Packages
        </p>
        <h1 className="mt-3 font-display text-4xl font-extrabold text-white sm:text-6xl">
          Flexible Plans for Every Growth Stage
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-sm text-zinc-400">
          Proposed launch prices. Meta advertising budgets, additional shooting expenses, travel, and applicable taxes are charged separately.
        </p>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {packages.map((pkg) => (
          <div
            key={pkg._id}
            className={`relative flex flex-col justify-between rounded-2xl border p-8 ${
              pkg.popular
                ? 'border-[#D5FA38] bg-[#252525]/80 shadow-xl shadow-[#D5FA38]/5'
                : 'border-white/10 bg-[#252525]/40'
            }`}
          >
            {pkg.popular && (
              <span className="absolute -top-3 right-6 rounded-full bg-[#D5FA38] px-3 py-1 text-[11px] font-bold text-[#101010]">
                RECOMMENDED
              </span>
            )}
            <div>
              <h2 className="font-display text-2xl font-bold text-white">{pkg.name}</h2>
              <p className="mt-2 text-sm text-zinc-400">{pkg.description}</p>
              <div className="mt-6 flex items-baseline gap-1.5">
                <span className="font-display text-4xl font-extrabold text-[#D5FA38]">
                  ₹{Number(pkg.price).toLocaleString('en-IN')}
                </span>
                <span className="text-xs text-zinc-400">/ {pkg.billingCycle}</span>
              </div>
              <ul className="mt-6 space-y-3">
                {(pkg.features || []).map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-zinc-200">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D5FA38]" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <Link
              to="/contact"
              className={`mt-8 block rounded-full py-3.5 text-center text-sm font-bold transition ${
                pkg.popular
                  ? 'bg-[#D5FA38] text-[#101010] hover:brightness-110'
                  : 'border border-white/15 text-white hover:border-[#D5FA38] hover:text-[#D5FA38]'
              }`}
            >
              {pkg.ctaText || 'Choose Plan'}
            </Link>
          </div>
        ))}
      </div>

      <div className="mt-16">
        <RevenueCalculator />
      </div>
    </div>
  );
}
