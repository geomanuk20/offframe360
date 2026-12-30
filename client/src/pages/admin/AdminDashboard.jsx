import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Inbox,
  FolderKanban,
  FileText,
  Briefcase,
  LogOut,
  Plus,
  Trash2,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const adminTabs = [
  { id: 'overview', label: 'Analytics Overview', icon: LayoutDashboard },
  { id: 'enquiries', label: 'Enquiries & Leads', icon: Inbox },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'users', label: 'Clients & Team', icon: Users },
  { id: 'invoices', label: 'Invoices & Payments', icon: FileText },
  { id: 'cms', label: 'Portfolio & Blog CMS', icon: Briefcase },
];

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState('overview');
  const [overview, setOverview] = useState({ kpis: {}, revenueSeries: [] });
  const [enquiries, setEnquiries] = useState([]);
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [portfolios, setPortfolios] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [toast, setToast] = useState('');

  const [newUser, setNewUser] = useState({ name: '', email: '', role: 'client', company: '' });
  const [newInvoice, setNewInvoice] = useState({
    clientId: '',
    clientName: '',
    projectTitle: '',
    amount: 19999,
    dueDate: '2027-01-30',
  });
  const [newBlog, setNewBlog] = useState({
    title: '',
    category: 'Digital Marketing',
    excerpt: '',
    content: '',
    coverImage:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80',
  });

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const loadAll = async () => {
    try {
      const [ov, enq, proj, usr, inv, port, blg] = await Promise.all([
        api.get('/admin/overview'),
        api.get('/admin/enquiries'),
        api.get('/portal/projects'),
        api.get('/admin/users'),
        api.get('/portal/invoices'),
        api.get('/public/portfolios'),
        api.get('/admin/blogs'),
      ]);
      setOverview(ov.data);
      setEnquiries(enq.data);
      setProjects(proj.data);
      setUsers(usr.data);
      setInvoices(inv.data);
      setPortfolios(port.data);
      setBlogs(blg.data);
      const firstClient = usr.data.find((u) => u.role === 'client');
      if (firstClient && !newInvoice.clientId) {
        setNewInvoice((prev) => ({
          ...prev,
          clientId: firstClient._id,
          clientName: `${firstClient.name} (${firstClient.company || 'Client'})`,
        }));
      }
    } catch {
      // handled by auth guard
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const updateEnquiryStatus = async (id, status) => {
    await api.patch(`/admin/enquiries/${id}`, { status });
    notify('Lead status updated');
    loadAll();
  };

  const updateProjectProgress = async (id, progress, status) => {
    await api.patch(`/admin/projects/${id}`, { progress: Number(progress), status });
    notify('Project updated');
    loadAll();
  };

  const createUser = async (e) => {
    e.preventDefault();
    await api.post('/admin/users', newUser);
    setNewUser({ name: '', email: '', role: 'client', company: '' });
    notify('User added successfully');
    loadAll();
  };

  const createInvoice = async (e) => {
    e.preventDefault();
    await api.post('/admin/invoices', newInvoice);
    notify('GST Invoice generated');
    loadAll();
  };

  const createBlog = async (e) => {
    e.preventDefault();
    await api.post('/admin/blogs', newBlog);
    setNewBlog({ ...newBlog, title: '', excerpt: '', content: '' });
    notify('Blog article published');
    loadAll();
  };

  const deletePortfolio = async (id) => {
    await api.delete(`/admin/portfolios/${id}`);
    notify('Portfolio item removed');
    loadAll();
  };

  const deleteBlog = async (id) => {
    await api.delete(`/admin/blogs/${id}`);
    notify('Blog post deleted');
    loadAll();
  };

  const kpis = overview.kpis || {};

  return (
    <div className="min-h-screen bg-[#101010] text-white">
      <header className="border-b border-white/10 bg-[#141414] px-6 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="font-display text-lg font-bold">
              OFFFRAME<span className="text-[#D5FA38]">360</span>
            </Link>
            <span className="rounded-full bg-[#D5FA38] px-3 py-0.5 text-xs font-bold text-[#101010]">
              Admin Command
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden text-xs text-zinc-400 sm:inline">
              Signed in as <strong className="text-white">{user?.name}</strong>
            </span>
            <button
              onClick={() => {
                logout();
                navigate('/');
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-xs text-zinc-300 hover:border-red-400 hover:text-red-400"
            >
              <LogOut className="h-3.5 w-3.5" /> Logout
            </button>
          </div>
        </div>
      </header>

      {toast && (
        <div className="mx-auto mt-4 max-w-7xl px-6">
          <div className="rounded-xl border border-[#D5FA38]/40 bg-[#D5FA38]/10 px-4 py-3 text-sm text-[#D5FA38]">
            {toast}
          </div>
        </div>
      )}

      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="flex flex-wrap gap-2 border-b border-white/10 pb-5">
          {adminTabs.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                  tab === t.id
                    ? 'bg-[#D5FA38] text-[#101010]'
                    : 'bg-[#252525]/70 text-zinc-300 hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* OVERVIEW */}
        {tab === 'overview' && (
          <div className="mt-8 space-y-8">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-white/10 bg-[#252525]/50 p-5">
                <p className="text-xs text-zinc-400">Active Clients</p>
                <p className="mt-1 font-display text-3xl font-extrabold text-white">
                  {kpis.totalClients ?? 0}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#252525]/50 p-5">
                <p className="text-xs text-zinc-400">Active Projects</p>
                <p className="mt-1 font-display text-3xl font-extrabold text-[#D5FA38]">
                  {kpis.activeProjects ?? 0}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#252525]/50 p-5">
                <p className="text-xs text-zinc-400">New Enquiries</p>
                <p className="mt-1 font-display text-3xl font-extrabold text-white">
                  {kpis.newLeads ?? 0}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#252525]/50 p-5">
                <p className="text-xs text-zinc-400">Collected Revenue</p>
                <p className="mt-1 font-display text-3xl font-extrabold text-[#D5FA38]">
                  ₹{Number(kpis.totalRevenue || 0).toLocaleString('en-IN')}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#252525]/50 p-6">
              <h3 className="font-display text-lg font-bold text-white">
                Monthly Agency Revenue vs Operating Expenses (INR)
              </h3>
              <div className="mt-6 h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={overview.revenueSeries || []}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                    <XAxis dataKey="month" stroke="#999" fontSize={12} />
                    <YAxis stroke="#999" fontSize={12} />
                    <Tooltip contentStyle={{ backgroundColor: '#101010', borderColor: '#333' }} />
                    <Bar dataKey="revenue" fill="#D5FA38" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="expenses" fill="#52525b" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* ENQUIRIES */}
        {tab === 'enquiries' && (
          <div className="mt-8 space-y-4">
            {enquiries.map((e) => (
              <div
                key={e._id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#252525]/50 p-5"
              >
                <div>
                  <span className="text-xs font-semibold text-[#D5FA38]">
                    {e.serviceInterest} • {e.budget}
                  </span>
                  <h4 className="mt-1 font-display text-lg font-bold text-white">
                    {e.name} {e.company ? `(${e.company})` : ''}
                  </h4>
                  <p className="text-xs text-zinc-400">
                    {e.email} • {e.phone}
                  </p>
                  <p className="mt-2 text-sm text-zinc-300">{e.message}</p>
                </div>
                <select
                  value={e.status}
                  onChange={(ev) => updateEnquiryStatus(e._id, ev.target.value)}
                  className="rounded-xl border border-white/15 bg-[#101010] px-3 py-2 text-xs font-semibold text-[#D5FA38]"
                >
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="proposal_sent">Proposal Sent</option>
                  <option value="converted">Converted</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
            ))}
          </div>
        )}

        {/* PROJECTS */}
        {tab === 'projects' && (
          <div className="mt-8 space-y-4">
            {projects.map((p) => (
              <div
                key={p._id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#252525]/50 p-5"
              >
                <div>
                  <span className="text-xs text-[#D5FA38]">{p.company || p.clientName}</span>
                  <h4 className="font-display text-lg font-bold text-white">{p.title}</h4>
                  <p className="text-xs text-zinc-400">
                    {p.serviceType} • Deadline: {p.deadline}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    min="0"
                    max="100"
                    defaultValue={p.progress}
                    onBlur={(e) => updateProjectProgress(p._id, e.target.value, p.status)}
                    className="w-20 rounded-lg border border-white/15 bg-[#101010] px-2.5 py-1.5 text-xs text-white"
                  />
                  <select
                    value={p.status}
                    onChange={(e) => updateProjectProgress(p._id, p.progress, e.target.value)}
                    className="rounded-lg border border-white/15 bg-[#101010] px-3 py-1.5 text-xs text-[#D5FA38]"
                  >
                    <option value="discovery">Discovery</option>
                    <option value="in_production">In Production</option>
                    <option value="review">Client Review</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* USERS */}
        {tab === 'users' && (
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <form
              onSubmit={createUser}
              className="rounded-2xl border border-white/10 bg-[#252525]/50 p-6 lg:col-span-4"
            >
              <h3 className="font-display text-lg font-bold text-white">Add Client / Team Member</h3>
              <div className="mt-4 space-y-3">
                <input
                  required
                  placeholder="Full Name"
                  value={newUser.name}
                  onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-[#101010] px-3 py-2 text-sm text-white"
                />
                <input
                  required
                  type="email"
                  placeholder="Email"
                  value={newUser.email}
                  onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-[#101010] px-3 py-2 text-sm text-white"
                />
                <input
                  placeholder="Company / Designation"
                  value={newUser.company}
                  onChange={(e) => setNewUser({ ...newUser, company: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-[#101010] px-3 py-2 text-sm text-white"
                />
                <select
                  value={newUser.role}
                  onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-[#101010] px-3 py-2 text-sm text-white"
                >
                  <option value="client">Client</option>
                  <option value="employee">Employee</option>
                  <option value="admin">Admin</option>
                </select>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#D5FA38] py-2.5 text-xs font-bold text-[#101010]"
                >
                  <Plus className="h-4 w-4" /> Create Account
                </button>
              </div>
            </form>

            <div className="space-y-3 lg:col-span-8">
              {users.map((u) => (
                <div
                  key={u._id}
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#252525]/40 p-4"
                >
                  <div>
                    <p className="font-display text-sm font-bold text-white">{u.name}</p>
                    <p className="text-xs text-zinc-400">
                      {u.email} • {u.company || u.designation}
                    </p>
                  </div>
                  <span className="rounded-full bg-[#101010] px-3 py-1 text-[11px] font-bold uppercase text-[#D5FA38]">
                    {u.role}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* INVOICES */}
        {tab === 'invoices' && (
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <form
              onSubmit={createInvoice}
              className="rounded-2xl border border-white/10 bg-[#252525]/50 p-6 lg:col-span-4"
            >
              <h3 className="font-display text-lg font-bold text-white">Generate GST Invoice</h3>
              <div className="mt-4 space-y-3">
                <select
                  value={newInvoice.clientId}
                  onChange={(e) => {
                    const found = users.find((u) => u._id === e.target.value);
                    setNewInvoice({
                      ...newInvoice,
                      clientId: e.target.value,
                      clientName: found ? `${found.name} (${found.company || 'Client'})` : '',
                    });
                  }}
                  className="w-full rounded-xl border border-white/10 bg-[#101010] px-3 py-2 text-sm text-white"
                >
                  {users
                    .filter((u) => u.role === 'client')
                    .map((c) => (
                      <option key={c._id} value={c._id}>
                        {c.name} ({c.company})
                      </option>
                    ))}
                </select>
                <input
                  required
                  placeholder="Project / Retainer Title"
                  value={newInvoice.projectTitle}
                  onChange={(e) => setNewInvoice({ ...newInvoice, projectTitle: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-[#101010] px-3 py-2 text-sm text-white"
                />
                <input
                  required
                  type="number"
                  placeholder="Amount (INR)"
                  value={newInvoice.amount}
                  onChange={(e) => setNewInvoice({ ...newInvoice, amount: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-[#101010] px-3 py-2 text-sm text-white"
                />
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#D5FA38] py-2.5 text-xs font-bold text-[#101010]"
                >
                  Issue Invoice (+18% GST)
                </button>
              </div>
            </form>

            <div className="space-y-3 lg:col-span-8">
              {invoices.map((inv) => (
                <div
                  key={inv._id}
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#252525]/40 p-4"
                >
                  <div>
                    <p className="font-display text-sm font-bold text-white">
                      {inv.invoiceNumber} — {inv.projectTitle}
                    </p>
                    <p className="text-xs text-zinc-400">{inv.clientName}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-base font-bold text-[#D5FA38]">
                      ₹{Number(inv.totalAmount).toLocaleString('en-IN')}
                    </p>
                    <p className="text-[11px] uppercase text-zinc-400">{inv.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CMS */}
        {tab === 'cms' && (
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <form
              onSubmit={createBlog}
              className="rounded-2xl border border-white/10 bg-[#252525]/50 p-6 lg:col-span-5"
            >
              <h3 className="font-display text-lg font-bold text-white">Publish Blog Article</h3>
              <div className="mt-4 space-y-3">
                <input
                  required
                  placeholder="Article Title"
                  value={newBlog.title}
                  onChange={(e) => setNewBlog({ ...newBlog, title: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-[#101010] px-3 py-2 text-sm text-white"
                />
                <input
                  required
                  placeholder="Category (e.g., Meta Ads)"
                  value={newBlog.category}
                  onChange={(e) => setNewBlog({ ...newBlog, category: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-[#101010] px-3 py-2 text-sm text-white"
                />
                <input
                  required
                  placeholder="Short Excerpt"
                  value={newBlog.excerpt}
                  onChange={(e) => setNewBlog({ ...newBlog, excerpt: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-[#101010] px-3 py-2 text-sm text-white"
                />
                <textarea
                  required
                  rows={4}
                  placeholder="Full Article Content"
                  value={newBlog.content}
                  onChange={(e) => setNewBlog({ ...newBlog, content: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-[#101010] px-3 py-2 text-sm text-white"
                />
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#D5FA38] py-2.5 text-xs font-bold text-[#101010]"
                >
                  Publish Article
                </button>
              </div>
            </form>

            <div className="space-y-6 lg:col-span-7">
              <div>
                <h3 className="font-display text-lg font-bold text-white">Portfolio Items</h3>
                <div className="mt-3 space-y-2">
                  {portfolios.map((p) => (
                    <div
                      key={p._id}
                      className="flex items-center justify-between rounded-xl border border-white/10 bg-[#252525]/40 px-4 py-3"
                    >
                      <div>
                        <p className="text-sm font-semibold text-white">{p.title}</p>
                        <p className="text-xs text-zinc-400">{p.category}</p>
                      </div>
                      <button
                        onClick={() => deletePortfolio(p._id)}
                        className="text-zinc-400 hover:text-red-400"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-display text-lg font-bold text-white">Published Blogs</h3>
                <div className="mt-3 space-y-2">
                  {blogs.map((b) => (
                    <div
                      key={b._id}
                      className="flex items-center justify-between rounded-xl border border-white/10 bg-[#252525]/40 px-4 py-3"
                    >
                      <div>
                        <p className="text-sm font-semibold text-white">{b.title}</p>
                        <p className="text-xs text-zinc-400">{b.category}</p>
                      </div>
                      <button
                        onClick={() => deleteBlog(b._id)}
                        className="text-zinc-400 hover:text-red-400"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
