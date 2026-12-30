import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Shield, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function LoginPage({ portalType = 'client' }) {
  const isAdmin = portalType === 'admin';
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const fillDemo = () => {
    if (isAdmin) {
      setEmail('admin@offframe360.com');
      setPassword('admin123');
    } else {
      setEmail('client@brand.com');
      setPassword('client123');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      let user;
      if (mode === 'register' && !isAdmin) {
        user = await register({ name, company, email, password });
      } else {
        user = await login(email, password);
      }
      if (user.role === 'admin' || user.role === 'employee') {
        navigate('/admin');
      } else {
        navigate('/client');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#101010] px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#252525]/60 p-8 backdrop-blur-xl">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-[#D5FA38]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to OFFFRAME360
        </Link>

        <div className="mt-6 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D5FA38] text-[#101010]">
            {isAdmin ? <Shield className="h-5 w-5" /> : <Lock className="h-5 w-5" />}
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold text-white">
              {isAdmin ? 'Admin Command Center' : 'Client Portal'}
            </h1>
            <p className="text-xs text-zinc-400">
              {isAdmin
                ? 'Manage clients, leads, projects & revenue'
                : 'Track projects, approve content & pay invoices'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={fillDemo}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-[#D5FA38]/40 bg-[#D5FA38]/10 px-4 py-2.5 text-xs font-semibold text-[#D5FA38] transition hover:bg-[#D5FA38]/20"
        >
          Fill Demo {isAdmin ? 'Admin' : 'Client'} Credentials
        </button>

        {error && (
          <div className="mt-4 rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-400">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {mode === 'register' && !isAdmin && (
            <>
              <div>
                <label className="text-xs text-zinc-300">Full Name</label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-white/10 bg-[#101010] px-4 py-2.5 text-sm text-white outline-none focus:border-[#D5FA38]"
                />
              </div>
              <div>
                <label className="text-xs text-zinc-300">Brand / Company</label>
                <input
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-white/10 bg-[#101010] px-4 py-2.5 text-sm text-white outline-none focus:border-[#D5FA38]"
                />
              </div>
            </>
          )}

          <div>
            <label className="text-xs text-zinc-300">Email Address</label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={isAdmin ? 'admin@offframe360.com' : 'client@brand.com'}
              className="mt-1 w-full rounded-xl border border-white/10 bg-[#101010] px-4 py-2.5 text-sm text-white outline-none focus:border-[#D5FA38]"
            />
          </div>

          <div>
            <label className="text-xs text-zinc-300">Password</label>
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="mt-1 w-full rounded-xl border border-white/10 bg-[#101010] px-4 py-2.5 text-sm text-white outline-none focus:border-[#D5FA38]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#D5FA38] py-3 text-sm font-bold text-[#101010] transition hover:brightness-110 disabled:opacity-50"
          >
            {loading ? 'Signing in...' : mode === 'register' ? 'Create Client Account' : 'Sign In'}
          </button>
        </form>

        {!isAdmin && (
          <p className="mt-5 text-center text-xs text-zinc-400">
            {mode === 'login' ? 'New client?' : 'Already have an account?'}{' '}
            <button
              type="button"
              onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
              className="font-semibold text-[#D5FA38] hover:underline"
            >
              {mode === 'login' ? 'Register here' : 'Sign in'}
            </button>
          </p>
        )}
      </div>
    </div>
  );
}
