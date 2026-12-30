import { Link } from 'react-router-dom';
import { ArrowUpRight, Instagram, Linkedin, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#101010] pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-[#252525]/60 p-8 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D5FA38]">
              BEYOND THE FRAME.
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              We create. We connect. We grow brands.
            </h3>
            <p className="mt-1 text-sm text-zinc-400">
              A 360° digital creative agency built for ambitious brands.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#D5FA38] px-6 py-3.5 text-sm font-bold text-[#101010] transition hover:scale-[1.02]"
          >
            Book a Discovery Call
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#D5FA38] text-[#101010] font-display font-extrabold text-xs">
                360
              </div>
              <span className="font-display text-lg font-bold">
                OFFFRAME<span className="text-[#D5FA38]">360</span>
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Creative Production • Digital Marketing • Advertising. Engineered for modern brands ready to scale.
            </p>
            <div className="mt-4 flex gap-3">
              <a
                href="#instagram"
                className="rounded-lg bg-[#252525] p-2 text-zinc-400 transition hover:text-[#D5FA38]"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#youtube"
                className="rounded-lg bg-[#252525] p-2 text-zinc-400 transition hover:text-[#D5FA38]"
                aria-label="YouTube"
              >
                <Youtube className="h-4 w-4" />
              </a>
              <a
                href="#linkedin"
                className="rounded-lg bg-[#252525] p-2 text-zinc-400 transition hover:text-[#D5FA38]"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">Agency</h4>
            <ul className="mt-3 space-y-2 text-sm text-zinc-400">
              <li><Link to="/about" className="hover:text-[#D5FA38]">About Us</Link></li>
              <li><Link to="/services" className="hover:text-[#D5FA38]">Services</Link></li>
              <li><Link to="/portfolio" className="hover:text-[#D5FA38]">Portfolio</Link></li>
              <li><Link to="/case-studies" className="hover:text-[#D5FA38]">Case Studies</Link></li>
              <li><Link to="/pricing" className="hover:text-[#D5FA38]">Pricing Packages</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">Portals</h4>
            <ul className="mt-3 space-y-2 text-sm text-zinc-400">
              <li><Link to="/client/login" className="hover:text-[#D5FA38]">Client Portal Login</Link></li>
              <li><Link to="/admin/login" className="hover:text-[#D5FA38]">Admin Dashboard</Link></li>
              <li><Link to="/blog" className="hover:text-[#D5FA38]">Editorial & Insights</Link></li>
              <li><Link to="/contact" className="hover:text-[#D5FA38]">Submit Project Brief</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">Studio Contact</h4>
            <ul className="mt-3 space-y-2.5 text-sm text-zinc-400">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#D5FA38]" /> hello@offframe360.com
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#D5FA38]" /> +91 98765 43210
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#D5FA38]" /> Bengaluru • Mumbai • Remote
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-zinc-500 sm:flex-row">
          <p>© {new Date().getFullYear()} OFFFRAME360 Digital Creative Agency. All rights reserved.</p>
          <p>Built with MERN Stack • #101010 / #D5FA38</p>
        </div>
      </div>
    </footer>
  );
}
