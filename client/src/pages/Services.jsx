import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import api from '../services/api';

export default function Services() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    api.get('/public/services').then((res) => setServices(res.data)).catch(() => {});
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D5FA38]">
        360° Capabilities
      </p>
      <h1 className="mt-3 font-display text-4xl font-extrabold text-white sm:text-6xl">
        Services Engineered for Brand Velocity
      </h1>
      <p className="mt-4 max-w-2xl text-zinc-400">
        Choose a single specialized discipline or combine all six into an integrated growth retainer.
      </p>

      <div className="mt-12 space-y-8">
        {services.map((service, idx) => (
          <div
            key={service._id || idx}
            className="grid gap-8 overflow-hidden rounded-3xl border border-white/10 bg-[#252525]/40 p-6 md:grid-cols-12 md:p-8"
          >
            <div className="md:col-span-5">
              <img
                src={service.image}
                alt={service.title}
                className="h-64 w-full rounded-2xl object-cover"
              />
            </div>
            <div className="flex flex-col justify-between md:col-span-7">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#D5FA38]">
                  0{idx + 1} • {service.tagline}
                </span>
                <h2 className="mt-2 font-display text-3xl font-bold text-white">{service.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">{service.description}</p>

                <div className="mt-5 grid gap-2 sm:grid-cols-2">
                  {(service.deliverables || []).map((item) => (
                    <div key={item} className="flex items-center gap-2 text-sm text-zinc-200">
                      <CheckCircle2 className="h-4 w-4 text-[#D5FA38]" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <div>
                  <span className="text-xs text-zinc-400">Starting from</span>
                  <p className="font-display text-xl font-bold text-[#D5FA38]">
                    ₹{Number(service.startingPrice || 9999).toLocaleString('en-IN')}
                  </p>
                </div>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#D5FA38] px-5 py-2.5 text-xs font-bold text-[#101010] transition hover:brightness-110"
                >
                  Request Proposal <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
