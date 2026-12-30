import { useState } from 'react';
import { Send, MessageCircle, Mail, Phone, CheckCircle2 } from 'lucide-react';
import api from '../services/api';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    serviceInterest: 'Full 360° Agency',
    budget: '₹19,999/mo (Growth)',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatusMsg('');
    setErrorMsg('');
    try {
      const res = await api.post('/public/enquiries', form);
      setStatusMsg(res.data.message);
      setForm({
        name: '',
        email: '',
        phone: '',
        company: '',
        serviceInterest: 'Full 360° Agency',
        budget: '₹19,999/mo (Growth)',
        message: '',
      });
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Failed to submit enquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D5FA38]">
            Let’s Build Together
          </p>
          <h1 className="mt-3 font-display text-4xl font-extrabold text-white sm:text-5xl">
            Step Beyond the Frame.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400">
            Tell us about your brand, campaign goals, or production timeline. Every enquiry lands directly in our agency pipeline.
          </p>

          <div className="mt-8 space-y-4">
            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#252525]/50 p-4">
              <Mail className="h-5 w-5 text-[#D5FA38]" />
              <div>
                <p className="text-xs text-zinc-400">Email</p>
                <p className="text-sm font-semibold text-white">hello@offframe360.com</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#252525]/50 p-4">
              <Phone className="h-5 w-5 text-[#D5FA38]" />
              <div>
                <p className="text-xs text-zinc-400">Phone / Studio Desk</p>
                <p className="text-sm font-semibold text-white">+91 98765 43210</p>
              </div>
            </div>
            <a
              href="https://wa.me/919876543210?text=Hi%20OFFFRAME360!"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl bg-[#D5FA38] px-5 py-3.5 text-sm font-bold text-[#101010] transition hover:brightness-110"
            >
              <MessageCircle className="h-4 w-4" />
              Chat Directly on WhatsApp
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-white/10 bg-[#252525]/50 p-6 sm:p-8"
          >
            <h2 className="font-display text-2xl font-bold text-white">Project Enquiry Form</h2>
            {statusMsg && (
              <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#D5FA38]/40 bg-[#D5FA38]/10 p-4 text-sm text-[#D5FA38]">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                {statusMsg}
              </div>
            )}
            {errorMsg && (
              <div className="mt-4 rounded-xl border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-400">
                {errorMsg}
              </div>
            )}

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-medium text-zinc-300">Your Name *</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Riya Kapoor"
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#101010] px-4 py-2.5 text-sm text-white outline-none focus:border-[#D5FA38]"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-zinc-300">Work Email *</label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="riya@brand.com"
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#101010] px-4 py-2.5 text-sm text-white outline-none focus:border-[#D5FA38]"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-zinc-300">Phone / WhatsApp</label>
                <input
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 98201 11223"
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#101010] px-4 py-2.5 text-sm text-white outline-none focus:border-[#D5FA38]"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-zinc-300">Brand / Company</label>
                <input
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  placeholder="Veloce Roasters"
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#101010] px-4 py-2.5 text-sm text-white outline-none focus:border-[#D5FA38]"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-zinc-300">Service Interest</label>
                <select
                  value={form.serviceInterest}
                  onChange={(e) => setForm({ ...form, serviceInterest: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#101010] px-4 py-2.5 text-sm text-white outline-none focus:border-[#D5FA38]"
                >
                  <option>Full 360° Agency</option>
                  <option>Videography</option>
                  <option>Digital Marketing</option>
                  <option>Meta Ads</option>
                  <option>Branding &amp; Graphic Design</option>
                  <option>Video Editing</option>
                  <option>Web Development</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-zinc-300">Estimated Budget</label>
                <select
                  value={form.budget}
                  onChange={(e) => setForm({ ...form, budget: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#101010] px-4 py-2.5 text-sm text-white outline-none focus:border-[#D5FA38]"
                >
                  <option>₹9,999/mo (Starter)</option>
                  <option>₹19,999/mo (Growth)</option>
                  <option>₹34,999/mo (Premium)</option>
                  <option>₹50,000+ Custom Project</option>
                </select>
              </div>
            </div>

            <div className="mt-4">
              <label className="text-xs font-medium text-zinc-300">Project Brief *</label>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell us about your campaign goals, launch date, and deliverables..."
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#101010] px-4 py-2.5 text-sm text-white outline-none focus:border-[#D5FA38]"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#D5FA38] px-6 py-3.5 text-sm font-bold text-[#101010] transition hover:brightness-110 disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
              {submitting ? 'Sending Brief...' : 'Submit Enquiry'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
