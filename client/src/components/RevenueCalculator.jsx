import { useState } from 'react';
import { Calculator } from 'lucide-react';

export default function RevenueCalculator() {
  const [starterClients, setStarterClients] = useState(3);
  const [growthClients, setGrowthClients] = useState(4);
  const [premiumClients, setPremiumClients] = useState(2);

  const monthlyGross =
    starterClients * 9999 + growthClients * 19999 + premiumClients * 34999;
  const annualProjected = monthlyGross * 12;

  const formatINR = (val) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);

  return (
    <div className="rounded-2xl border border-white/10 bg-[#252525]/60 p-6 sm:p-8">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D5FA38]/15 text-[#D5FA38]">
          <Calculator className="h-5 w-5" />
        </div>
        <div>
          <h3 className="font-display text-xl font-bold text-white">
            Agency Monthly Revenue Calculator
          </h3>
          <p className="text-xs text-zinc-400">
            Model recurring retainer revenue across Starter, Growth & Premium tiers
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-3">
        <div className="rounded-xl border border-white/10 bg-[#101010] p-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-zinc-300">Starter Clients (₹9,999)</span>
            <span className="font-display font-bold text-[#D5FA38]">{starterClients}</span>
          </div>
          <input
            type="range"
            min="0"
            max="20"
            value={starterClients}
            onChange={(e) => setStarterClients(Number(e.target.value))}
            className="mt-3 w-full accent-[#D5FA38]"
          />
        </div>

        <div className="rounded-xl border border-white/10 bg-[#101010] p-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-zinc-300">Growth Clients (₹19,999)</span>
            <span className="font-display font-bold text-[#D5FA38]">{growthClients}</span>
          </div>
          <input
            type="range"
            min="0"
            max="20"
            value={growthClients}
            onChange={(e) => setGrowthClients(Number(e.target.value))}
            className="mt-3 w-full accent-[#D5FA38]"
          />
        </div>

        <div className="rounded-xl border border-white/10 bg-[#101010] p-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-zinc-300">Premium Clients (₹34,999)</span>
            <span className="font-display font-bold text-[#D5FA38]">{premiumClients}</span>
          </div>
          <input
            type="range"
            min="0"
            max="20"
            value={premiumClients}
            onChange={(e) => setPremiumClients(Number(e.target.value))}
            className="mt-3 w-full accent-[#D5FA38]"
          />
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-[#D5FA38]/30 bg-[#101010] p-5">
          <p className="text-xs uppercase tracking-wider text-zinc-400">
            Estimated Monthly Gross Revenue
          </p>
          <p className="mt-1 font-display text-3xl font-extrabold text-[#D5FA38]">
            {formatINR(monthlyGross)}
          </p>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#101010] p-5">
          <p className="text-xs uppercase tracking-wider text-zinc-400">
            Annual Projected Revenue
          </p>
          <p className="mt-1 font-display text-3xl font-extrabold text-white">
            {formatINR(annualProjected)}
          </p>
        </div>
      </div>
      <p className="mt-3 text-[11px] text-zinc-500">
        * Before salaries, equipment, taxes and operating expenses. Meta advertising budgets, additional shooting expenses, travel and applicable taxes are charged separately.
      </p>
    </div>
  );
}
