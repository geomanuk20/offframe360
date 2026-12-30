import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FolderKanban,
  CheckCircle2,
  XCircle,
  BarChart3,
  FileText,
  CreditCard,
  LifeBuoy,
  LogOut,
  Download,
  Send,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const tabs = [
  { id: 'projects', label: 'My Projects', icon: FolderKanban },
  { id: 'approvals', label: 'Content Approval', icon: CheckCircle2 },
  { id: 'analytics', label: 'Campaign Analytics', icon: BarChart3 },
  { id: 'documents', label: 'Documents & Invoices', icon: FileText },
  { id: 'payments', label: 'Payments', icon: CreditCard },
  { id: 'support', label: 'Support', icon: LifeBuoy },
];

export default function ClientDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('projects');
  const [projects, setProjects] = useState([]);
  const [campaigns, setCampaigns] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [payments, setPayments] = useState([]);
  const [feedbackMap, setFeedbackMap] = useState({});
  const [ticketForm, setTicketForm] = useState({ projectId: '', subject: '', message: '' });
  const [toast, setToast] = useState('');

  const loadData = async () => {
    try {
      const [p, c, i, pay] = await Promise.all([
        api.get('/portal/projects'),
        api.get('/portal/campaigns'),
        api.get('/portal/invoices'),
        api.get('/portal/payments'),
      ]);
      setProjects(p.data);
      setCampaigns(c.data);
      setInvoices(i.data);
      setPayments(pay.data);
      if (p.data.length > 0 && !ticketForm.projectId) {
        setTicketForm((prev) => ({ ...prev, projectId: p.data[0]._id }));
      }
    } catch {
      // handled by auth guard
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  };

  const handleDeliverableAction = async (projectId, deliverableId, status) => {
    const feedback = feedbackMap[deliverableId] || (status === 'approved' ? 'Approved!' : 'Needs revision');
    await api.patch(`/portal/projects/${projectId}/deliverables/${deliverableId}`, {
      status,
      feedback,
    });
    notify(`Deliverable marked as ${status.replace('_', ' ')}`);
    loadData();
  };

  const handlePayInvoice = async (invoiceId) => {
    await api.post(`/portal/invoices/${invoiceId}/pay`, { method: 'Razorpay UPI' });
    notify('Payment successful via Razorpay! Invoice marked as Paid.');
    loadData();
  };

  const handleSupportSubmit = async (e) => {
    e.preventDefault();
    if (!ticketForm.projectId) return;
    await api.post(`/portal/projects/${ticketForm.projectId}/support`, {
      subject: ticketForm.subject,
      message: ticketForm.message,
    });
    setTicketForm({ ...ticketForm, subject: '', message: '' });
    notify('Support request submitted to your creative producer.');
    loadData();
  };

  const downloadDocument = (inv) => {
    const content = `OFFFRAME360 - ${inv.type.toUpperCase()}\nNumber: ${inv.invoiceNumber}\nClient: ${inv.clientName}\nProject: ${inv.projectTitle}\nSubtotal: INR ${inv.amount}\nTax: INR ${inv.tax}\nTotal: INR ${inv.totalAmount}\nStatus: ${inv.status.toUpperCase()}`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${inv.invoiceNumber}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#101010] text-white">
      <header className="border-b border-white/10 bg-[#141414] px-6 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="font-display text-lg font-bold">
              OFFFRAME<span className="text-[#D5FA38]">360</span>
            </Link>
            <span className="rounded-full bg-[#D5FA38]/15 px-3 py-0.5 text-xs font-semibold text-[#D5FA38]">
              Client Portal
            </span>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-white">{user?.name}</p>
              <p className="text-xs text-zinc-400">{user?.company || user?.email}</p>
            </div>
            <button
              onClick={() => {
                logout();
                navigate('/');
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-xs font-medium text-zinc-300 hover:border-red-400 hover:text-red-400"
            >
              <LogOut className="h-3.5 w-3.5" /> Logout
            </button>
          </div>
        </div>
      </header>

      {toast && (
        <div className="mx-auto mt-4 max-w-7xl px-6">
          <div className="rounded-xl border border-[#D5FA38]/40 bg-[#D5FA38]/10 px-4 py-3 text-sm font-medium text-[#D5FA38]">
            {toast}
          </div>
        </div>
      )}

      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="flex flex-wrap gap-2 border-b border-white/10 pb-5">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                  activeTab === tab.id
                    ? 'bg-[#D5FA38] text-[#101010]'
                    : 'bg-[#252525]/70 text-zinc-300 hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* MY PROJECTS & STATUS */}
        {activeTab === 'projects' && (
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {projects.map((p) => (
              <div key={p._id} className="rounded-2xl border border-white/10 bg-[#252525]/50 p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-xs font-semibold text-[#D5FA38]">{p.serviceType}</span>
                    <h3 className="mt-1 font-display text-xl font-bold text-white">{p.title}</h3>
                  </div>
                  <span className="rounded-full bg-[#101010] px-3 py-1 text-xs font-semibold uppercase text-zinc-200">
                    {p.status.replace('_', ' ')}
                  </span>
                </div>

                <div className="mt-5">
                  <div className="flex justify-between text-xs text-zinc-400">
                    <span>Project Progress</span>
                    <span className="font-bold text-[#D5FA38]">{p.progress}%</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#101010]">
                    <div
                      className="h-full rounded-full bg-[#D5FA38]"
                      style={{ width: `${p.progress}%` }}
                    />
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between text-xs text-zinc-400">
                  <span>Team: {(p.assignedTeam || []).join(', ')}</span>
                  <span>Deadline: {p.deadline}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* CONTENT APPROVAL */}
        {activeTab === 'approvals' && (
          <div className="mt-8 space-y-8">
            {projects.map((p) => (
              <div key={p._id}>
                <h3 className="font-display text-xl font-bold text-white">{p.title}</h3>
                <div className="mt-4 grid gap-6 md:grid-cols-3">
                  {(p.deliverables || []).map((d) => (
                    <div
                      key={d._id}
                      className="overflow-hidden rounded-2xl border border-white/10 bg-[#252525]/50"
                    >
                      <img
                        src={d.previewUrl}
                        alt={d.title}
                        className="h-44 w-full object-cover"
                      />
                      <div className="p-4">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] uppercase text-zinc-400">{d.type}</span>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                              d.status === 'approved'
                                ? 'bg-[#D5FA38]/20 text-[#D5FA38]'
                                : d.status === 'revision_requested'
                                ? 'bg-amber-500/20 text-amber-300'
                                : 'bg-zinc-700 text-zinc-200'
                            }`}
                          >
                            {d.status.replace('_', ' ')}
                          </span>
                        </div>
                        <h4 className="mt-2 font-display text-sm font-bold text-white">{d.title}</h4>
                        <input
                          value={feedbackMap[d._id] ?? d.feedback ?? ''}
                          onChange={(e) =>
                            setFeedbackMap({ ...feedbackMap, [d._id]: e.target.value })
                          }
                          placeholder="Add approval note or revision feedback..."
                          className="mt-3 w-full rounded-lg border border-white/10 bg-[#101010] px-3 py-2 text-xs text-white outline-none focus:border-[#D5FA38]"
                        />
                        <div className="mt-3 grid grid-cols-2 gap-2">
                          <button
                            onClick={() => handleDeliverableAction(p._id, d._id, 'approved')}
                            className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#D5FA38] py-2 text-xs font-bold text-[#101010]"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" /> Approve
                          </button>
                          <button
                            onClick={() =>
                              handleDeliverableAction(p._id, d._id, 'revision_requested')
                            }
                            className="inline-flex items-center justify-center gap-1 rounded-lg border border-white/15 py-2 text-xs font-semibold text-zinc-200 hover:border-amber-400 hover:text-amber-300"
                          >
                            <XCircle className="h-3.5 w-3.5" /> Revise
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* CAMPAIGN ANALYTICS */}
        {activeTab === 'analytics' && (
          <div className="mt-8 space-y-6">
            {campaigns.map((c) => (
              <div key={c._id} className="rounded-2xl border border-white/10 bg-[#252525]/50 p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-semibold text-[#D5FA38]">{c.platform}</span>
                    <h3 className="font-display text-xl font-bold text-white">{c.name}</h3>
                  </div>
                  <div className="flex gap-6 text-right">
                    <div>
                      <p className="text-xs text-zinc-400">Impressions</p>
                      <p className="font-display text-lg font-bold text-white">
                        {c.impressions.toLocaleString('en-IN')}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-zinc-400">Leads</p>
                      <p className="font-display text-lg font-bold text-[#D5FA38]">{c.leads}</p>
                    </div>
                    <div>
                      <p className="text-xs text-zinc-400">ROAS</p>
                      <p className="font-display text-lg font-bold text-white">{c.roas}x</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={c.monthlySeries || []}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                      <XAxis dataKey="month" stroke="#999" fontSize={12} />
                      <YAxis stroke="#999" fontSize={12} />
                      <Tooltip
                        contentStyle={{ backgroundColor: '#101010', borderColor: '#333' }}
                      />
                      <Area
                        type="monotone"
                        dataKey="leads"
                        stroke="#D5FA38"
                        fill="#D5FA38"
                        fillOpacity={0.2}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* DOCUMENTS & INVOICES */}
        {activeTab === 'documents' && (
          <div className="mt-8 space-y-4">
            {invoices.map((inv) => (
              <div
                key={inv._id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#252525]/50 p-5"
              >
                <div>
                  <span className="rounded bg-[#101010] px-2 py-0.5 text-[10px] font-bold uppercase text-[#D5FA38]">
                    {inv.type}
                  </span>
                  <h4 className="mt-1 font-display text-lg font-bold text-white">
                    {inv.invoiceNumber} — {inv.projectTitle}
                  </h4>
                  <p className="text-xs text-zinc-400">Due: {inv.dueDate}</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="font-display text-xl font-bold text-white">
                      ₹{Number(inv.totalAmount).toLocaleString('en-IN')}
                    </p>
                    <p
                      className={`text-xs font-semibold uppercase ${
                        inv.status === 'paid' ? 'text-[#D5FA38]' : 'text-amber-400'
                      }`}
                    >
                      {inv.status}
                    </p>
                  </div>
                  <button
                    onClick={() => downloadDocument(inv)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-xs font-semibold text-zinc-200 hover:border-[#D5FA38] hover:text-[#D5FA38]"
                  >
                    <Download className="h-3.5 w-3.5" /> Download
                  </button>
                  {inv.status !== 'paid' && inv.type === 'invoice' && (
                    <button
                      onClick={() => handlePayInvoice(inv._id)}
                      className="rounded-lg bg-[#D5FA38] px-4 py-2 text-xs font-bold text-[#101010]"
                    >
                      Pay Now
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* PAYMENTS */}
        {activeTab === 'payments' && (
          <div className="mt-8 space-y-4">
            {payments.map((pay) => (
              <div
                key={pay._id}
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#252525]/50 p-5"
              >
                <div>
                  <p className="font-display text-base font-bold text-white">
                    {pay.invoiceNumber}
                  </p>
                  <p className="text-xs text-zinc-400">
                    {pay.method} • Txn: {pay.transactionId}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-display text-lg font-bold text-[#D5FA38]">
                    ₹{Number(pay.amount).toLocaleString('en-IN')}
                  </p>
                  <p className="text-xs uppercase text-zinc-400">{pay.status}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* SUPPORT */}
        {activeTab === 'support' && (
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleSupportSubmit}
              className="rounded-2xl border border-white/10 bg-[#252525]/50 p-6 lg:col-span-5"
            >
              <h3 className="font-display text-xl font-bold text-white">Submit Request / Feedback</h3>
              <div className="mt-4 space-y-4">
                <div>
                  <label className="text-xs text-zinc-300">Project</label>
                  <select
                    value={ticketForm.projectId}
                    onChange={(e) => setTicketForm({ ...ticketForm, projectId: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-white/10 bg-[#101010] px-3 py-2 text-sm text-white"
                  >
                    {projects.map((p) => (
                      <option key={p._id} value={p._id}>
                        {p.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-zinc-300">Subject</label>
                  <input
                    required
                    value={ticketForm.subject}
                    onChange={(e) => setTicketForm({ ...ticketForm, subject: e.target.value })}
                    placeholder="e.g., Need 16:9 YouTube thumbnail export"
                    className="mt-1 w-full rounded-xl border border-white/10 bg-[#101010] px-3 py-2 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="text-xs text-zinc-300">Details</label>
                  <textarea
                    required
                    rows={4}
                    value={ticketForm.message}
                    onChange={(e) => setTicketForm({ ...ticketForm, message: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-white/10 bg-[#101010] px-3 py-2 text-sm text-white"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#D5FA38] py-3 text-xs font-bold text-[#101010]"
                >
                  <Send className="h-3.5 w-3.5" /> Submit Ticket
                </button>
              </div>
            </form>

            <div className="space-y-4 lg:col-span-7">
              <h3 className="font-display text-xl font-bold text-white">Recent Support Tickets</h3>
              {projects.flatMap((p) =>
                (p.supportTickets || []).map((t) => (
                  <div
                    key={t._id}
                    className="rounded-2xl border border-white/10 bg-[#252525]/40 p-5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-[#D5FA38]">{p.title}</span>
                      <span className="rounded-full bg-[#101010] px-2.5 py-0.5 text-[11px] uppercase text-zinc-300">
                        {t.status}
                      </span>
                    </div>
                    <h4 className="mt-1 font-display text-base font-bold text-white">{t.subject}</h4>
                    <p className="mt-1 text-xs text-zinc-400">{t.message}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
