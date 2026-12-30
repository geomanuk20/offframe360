import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import {
  ArrowUpRight,
  Play,
  CheckCircle2,
  Star,
  Video,
  TrendingUp,
  Target,
  Palette,
  Film,
  Code2,
  X,
} from 'lucide-react';
import api from '../services/api';

const iconMap = {
  Video,
  TrendingUp,
  Target,
  Palette,
  Film,
  Code2,
};

export default function Home() {
  const heroRef = useRef(null);
  const [services, setServices] = useState([]);
  const [portfolios, setPortfolios] = useState([]);
  const [packages, setPackages] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [showreelOpen, setShowreelOpen] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
      });
    }, heroRef);

    Promise.all([
      api.get('/public/services'),
      api.get('/public/portfolios'),
      api.get('/public/packages'),
      api.get('/public/testimonials'),
    ])
      .then(([s, p, pkg, t]) => {
        setServices(s.data);
        setPortfolios(p.data.slice(0, 4));
        setPackages(pkg.data);
        setTestimonials(t.data);
      })
      .catch(() => {});

    return () => ctx.revert();
  }, []);

  return (
    <div>
      {/* HERO SECTION */}
      <section ref={heroRef} className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-[#D5FA38]/10 blur-[140px]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="hero-stagger inline-flex items-center gap-2 rounded-full border border-[#D5FA38]/30 bg-[#252525]/80 px-4 py-1.5 text-xs font-medium text-[#D5FA38]">
            Creative Production • Digital Marketing • Advertising
          </div>

          <h1 className="hero-stagger mt-6 max-w-5xl font-display text-5xl font-extrabold tracking-tight text-white sm:text-7xl lg:text-8xl leading-[0.95]">
            BEYOND THE <span className="text-[#D5FA38]">FRAME.</span>
          </h1>

          <p className="hero-stagger mt-6 max-w-2xl text-lg text-zinc-300 sm:text-xl">
            <strong className="text-white">We create. We connect. We grow brands.</strong> A 360° digital creative agency built for ambitious brands ready to dominate attention and revenue.
          </p>

          <div className="hero-stagger mt-9 flex flex-wrap items-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#D5FA38] px-7 py-3.5 text-sm font-bold text-[#101010] transition hover:scale-[1.03]"
            >
              Start Your Project
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <button
              onClick={() => setShowreelOpen(true)}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-[#252525]/60 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-[#D5FA38] hover:text-[#D5FA38]"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#D5FA38] text-[#101010]">
                <Play className="h-3 w-3 fill-current" />
              </span>
              Watch 2026 Showreel
            </button>
          </div>

          {/* Cinematic Hero Visual Banner */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.7 }}
            className="mt-14 relative overflow-hidden rounded-3xl border border-white/10 bg-[#252525]"
          >
            <img
              src="https://images.unsplash.com/photo-1579632652768-6cb9dcf85912?auto=format&fit=crop&w=1600&q=80"
              alt="OFFFRAME360 Studio Production"
              className="h-[320px] w-full object-cover opacity-75 sm:h-[440px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#101010] via-[#101010]/30 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#D5FA38]">
                  360° Studio + Growth Engine
                </p>
                <p className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                  From 4K Commercial Shoots to High-ROAS Meta Funnels
                </p>
              </div>
              <div className="flex gap-6 rounded-2xl border border-white/10 bg-[#101010]/85 px-5 py-3 backdrop-blur-md">
                <div>
                  <p className="font-display text-xl font-bold text-[#D5FA38]">4.2x</p>
                  <p className="text-[11px] text-zinc-400">Avg. Ad ROAS</p>
                </div>
                <div className="border-l border-white/10 pl-6">
                  <p className="font-display text-xl font-bold text-white">120+</p>
                  <p className="text-[11px] text-zinc-400">Campaigns Shipped</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* MARQUEE TICKER */}
      <div className="overflow-hidden border-y border-white/10 bg-[#D5FA38] py-3 text-[#101010]">
        <div className="animate-marquee flex items-center gap-8 font-display text-sm font-extrabold uppercase tracking-widest">
          {[...Array(2)].map((_, idx) => (
            <div key={idx} className="flex items-center gap-8">
              <span>VIDEOGRAPHY</span> • <span>DIGITAL MARKETING</span> • <span>META ADS</span> •{' '}
              <span>BRANDING &amp; GRAPHIC DESIGN</span> • <span>VIDEO EDITING</span> •{' '}
              <span>WEB DEVELOPMENT</span> •
            </div>
          ))}
        </div>
      </div>

      {/* SERVICES SECTION */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D5FA38]">
                What We Do
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl">
                Full-Stack Creative &amp; Growth Services
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#D5FA38] hover:underline"
            >
              Explore All Services <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => {
              const Icon = iconMap[service.icon] || Video;
              return (
                <motion.div
                  key={service._id || i}
                  whileHover={{ y: -6 }}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#252525]/50 p-6 transition hover:border-[#D5FA38]/50"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#D5FA38]/15 text-[#D5FA38] transition group-hover:bg-[#D5FA38] group-hover:text-[#101010]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-white">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{service.description}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {(service.deliverables || []).slice(0, 3).map((d) => (
                      <span
                        key={d}
                        className="rounded-full bg-[#101010] px-2.5 py-1 text-[11px] text-zinc-300"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SELECTED PORTFOLIO */}
      <section className="border-t border-white/10 bg-[#141414] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D5FA38]">
                Selected Work
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl">
                Crafted to Stand Out. Built to Convert.
              </h2>
            </div>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#D5FA38] hover:underline"
            >
              View Full Portfolio <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {portfolios.map((item) => (
              <Link
                key={item._id}
                to="/portfolio"
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#252525]/40 transition hover:border-[#D5FA38]/50"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-[#101010]/85 px-3 py-1 text-xs font-semibold text-[#D5FA38] backdrop-blur-sm">
                    {item.category}
                  </span>
                </div>
                <div className="p-6">
                  <p className="text-xs uppercase tracking-wider text-zinc-400">{item.client}</p>
                  <h3 className="mt-1 font-display text-xl font-bold text-white group-hover:text-[#D5FA38]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-400">{item.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING PREVIEW */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D5FA38]">
              Retainer Packages
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl">
              Transparent Growth Plans
            </h2>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {packages.map((pkg) => (
              <div
                key={pkg._id}
                className={`relative flex flex-col justify-between rounded-2xl border p-7 ${
                  pkg.popular
                    ? 'border-[#D5FA38] bg-[#252525]/80 shadow-xl shadow-[#D5FA38]/5'
                    : 'border-white/10 bg-[#252525]/40'
                }`}
              >
                {pkg.popular && (
                  <span className="absolute -top-3 right-6 rounded-full bg-[#D5FA38] px-3 py-1 text-[11px] font-bold text-[#101010]">
                    MOST POPULAR
                  </span>
                )}
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">{pkg.name}</h3>
                  <p className="mt-2 text-sm text-zinc-400">{pkg.description}</p>
                  <div className="mt-5 flex items-baseline gap-1.5">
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
                  className={`mt-8 block rounded-full py-3 text-center text-sm font-bold transition ${
                    pkg.popular
                      ? 'bg-[#D5FA38] text-[#101010] hover:brightness-110'
                      : 'border border-white/15 text-white hover:border-[#D5FA38] hover:text-[#D5FA38]'
                  }`}
                >
                  {pkg.ctaText || 'Get Started'}
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/pricing"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D5FA38] hover:underline"
            >
              Open Interactive Revenue Calculator &amp; Full Pricing <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="border-t border-white/10 bg-[#141414] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D5FA38]">
            Client Voices
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            Trusted by Ambitious Brands
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t._id} className="rounded-2xl border border-white/10 bg-[#252525]/50 p-6">
                <div className="flex gap-1 text-[#D5FA38]">
                  {[...Array(t.rating || 5)].map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-zinc-300">“{t.quote}”</p>
                <div className="mt-5 border-t border-white/10 pt-4">
                  <p className="font-display text-sm font-bold text-white">{t.clientName}</p>
                  <p className="text-xs text-zinc-400">
                    {t.role}, {t.company}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SHOWREEL MODAL */}
      {showreelOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-white/15 bg-[#101010]">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <span className="font-display text-sm font-bold text-[#D5FA38]">
                OFFFRAME360 — 2026 AGENCY SHOWREEL
              </span>
              <button
                onClick={() => setShowreelOpen(false)}
                className="rounded-lg p-1 text-zinc-400 hover:bg-[#252525] hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="aspect-video bg-[#181818] flex flex-col items-center justify-center p-8 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#D5FA38]/20 text-[#D5FA38]">
                <Film className="h-8 w-8" />
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold text-white">
                BEYOND THE FRAME — Studio Reel
              </h3>
              <p className="mt-2 max-w-md text-sm text-zinc-400">
                Commercial Films • High-Retention Reels • Motion Graphics • Brand Launches. Connect your Cloudinary MP4 URL in the Admin Portfolio CMS to stream live 4K reels here.
              </p>
              <Link
                to="/portfolio"
                onClick={() => setShowreelOpen(false)}
                className="mt-6 rounded-full bg-[#D5FA38] px-6 py-2.5 text-xs font-bold text-[#101010]"
              >
                Explore Portfolio Projects
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
