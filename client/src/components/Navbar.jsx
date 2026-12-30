import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ArrowUpRight, Shield, UserCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/case-studies', label: 'Case Studies' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#101010]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link to="/" className="group flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#D5FA38] text-[#101010] font-display font-extrabold text-sm tracking-tighter transition-transform group-hover:scale-105">
            360
          </div>
          <div>
            <span className="font-display text-lg font-bold tracking-tight text-white">
              OFFFRAME<span className="text-[#D5FA38]">360</span>
            </span>
            <p className="text-[10px] uppercase tracking-[0.22em] text-zinc-400">Beyond The Frame</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive ? 'text-[#D5FA38]' : 'text-zinc-300 hover:text-white'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          {user ? (
            <Link
              to={user.role === 'admin' || user.role === 'employee' ? '/admin' : '/client'}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D5FA38]/40 bg-[#D5FA38]/10 px-4 py-2 text-xs font-semibold text-[#D5FA38] transition hover:bg-[#D5FA38] hover:text-[#101010]"
            >
              <UserCheck className="h-3.5 w-3.5" />
              {user.role === 'admin' || user.role === 'employee' ? 'Admin Dashboard' : 'Client Portal'}
            </Link>
          ) : (
            <>
              <Link
                to="/client/login"
                className="rounded-full border border-white/15 px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:border-white/40 hover:text-white"
              >
                Client Login
              </Link>
              <Link
                to="/admin/login"
                className="inline-flex items-center gap-1 rounded-full bg-[#252525] px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:bg-zinc-700"
              >
                <Shield className="h-3.5 w-3.5 text-[#D5FA38]" />
                Admin
              </Link>
            </>
          )}
          <Link
            to="/contact"
            className="inline-flex items-center gap-1 rounded-full bg-[#D5FA38] px-4 py-2 text-xs font-bold text-[#101010] transition hover:brightness-110"
          >
            Start Project
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg border border-white/10 p-2 text-zinc-300 lg:hidden"
          aria-label="Toggle Menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#101010] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-medium ${
                    isActive ? 'bg-[#252525] text-[#D5FA38]' : 'text-zinc-300'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-white/10 pt-3">
              <Link
                to="/client/login"
                onClick={() => setOpen(false)}
                className="rounded-lg border border-white/15 py-2 text-center text-xs font-semibold text-white"
              >
                Client Login
              </Link>
              <Link
                to="/admin/login"
                onClick={() => setOpen(false)}
                className="rounded-lg bg-[#252525] py-2 text-center text-xs font-semibold text-[#D5FA38]"
              >
                Admin Login
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
