import express from 'express';
import bcrypt from 'bcryptjs';
import {
  Users,
  Services,
  Enquiries,
  Projects,
  Portfolios,
  Packages,
  Campaigns,
  Invoices,
  Payments,
  Blogs,
} from '../models/index.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.use(protect, authorize('admin', 'employee'));

router.get('/overview', async (_req, res) => {
  const [users, enquiries, projects, invoices, payments, campaigns] = await Promise.all([
    Users.find(),
    Enquiries.find(),
    Projects.find(),
    Invoices.find(),
    Payments.find(),
    Campaigns.find(),
  ]);

  const clients = users.filter((u) => u.role === 'client');
  const totalRevenue = payments.reduce((sum, p) => sum + (Number(p.amount) || 0), 0);
  const pendingAmount = invoices
    .filter((i) => i.status !== 'paid' && i.type === 'invoice')
    .reduce((sum, i) => sum + (Number(i.totalAmount) || 0), 0);
  const activeProjects = projects.filter((p) => p.status !== 'completed').length;
  const newLeads = enquiries.filter((e) => e.status === 'new').length;

  const revenueSeries = [
    { month: 'Jul', revenue: 95000, expenses: 38000 },
    { month: 'Aug', revenue: 124000, expenses: 42000 },
    { month: 'Sep', revenue: 142000, expenses: 45000 },
    { month: 'Oct', revenue: 158000, expenses: 49000 },
    { month: 'Nov', revenue: 171000, expenses: 52000 },
    { month: 'Dec', revenue: Math.max(179990, totalRevenue), expenses: 54000 },
  ];

  res.json({
    kpis: {
      totalClients: clients.length,
      activeProjects,
      newLeads,
      totalRevenue,
      pendingAmount,
      activeCampaigns: campaigns.filter((c) => c.status === 'active').length,
    },
    revenueSeries,
  });
});

// Users (Clients & Team)
router.get('/users', async (_req, res) => {
  const users = await Users.find();
  res.json(users.map(({ password, ...u }) => u));
});

router.post('/users', async (req, res) => {
  try {
    const { name, email, password, role, company, phone, designation } = req.body;
    const existing = await Users.findOne({ email: email.toLowerCase().trim() });
    if (existing) return res.status(400).json({ message: 'Email already exists' });
    const hashedPassword = await bcrypt.hash(password || 'offframe123', 10);
    const created = await Users.create({
      name,
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      role: role || 'client',
      company: company || '',
      phone: phone || '',
      designation: designation || '',
    });
    const { password: _, ...safe } = created;
    res.status(201).json(safe);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Enquiries
router.get('/enquiries', async (_req, res) => {
  res.json(await Enquiries.find());
});

router.patch('/enquiries/:id', async (req, res) => {
  const updated = await Enquiries.updateById(req.params.id, req.body);
  if (!updated) return res.status(404).json({ message: 'Enquiry not found' });
  res.json(updated);
});

// Projects
router.post('/projects', async (req, res) => {
  const created = await Projects.create(req.body);
  res.status(201).json(created);
});

router.patch('/projects/:id', async (req, res) => {
  const updated = await Projects.updateById(req.params.id, req.body);
  if (!updated) return res.status(404).json({ message: 'Project not found' });
  res.json(updated);
});

// Invoices
router.post('/invoices', async (req, res) => {
  const amount = Number(req.body.amount) || 0;
  const tax = Math.round(amount * 0.18);
  const totalAmount = amount + tax;
  const created = await Invoices.create({
    ...req.body,
    invoiceNumber: req.body.invoiceNumber || `INV-OFF-${Date.now().toString().slice(-6)}`,
    amount,
    tax,
    totalAmount,
    status: req.body.status || 'unpaid',
  });
  res.status(201).json(created);
});

// Services & Packages
router.post('/services', async (req, res) => {
  res.status(201).json(await Services.create(req.body));
});

router.patch('/packages/:id', async (req, res) => {
  const updated = await Packages.updateById(req.params.id, req.body);
  if (!updated) return res.status(404).json({ message: 'Package not found' });
  res.json(updated);
});

// Portfolio & Blog CMS
router.post('/portfolios', async (req, res) => {
  res.status(201).json(await Portfolios.create(req.body));
});

router.delete('/portfolios/:id', async (req, res) => {
  const removed = await Portfolios.deleteById(req.params.id);
  if (!removed) return res.status(404).json({ message: 'Portfolio item not found' });
  res.json({ message: 'Deleted' });
});

router.get('/blogs', async (_req, res) => {
  res.json(await Blogs.find());
});

router.post('/blogs', async (req, res) => {
  const slug =
    req.body.slug ||
    (req.body.title || 'post')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  res.status(201).json(await Blogs.create({ ...req.body, slug }));
});

router.delete('/blogs/:id', async (req, res) => {
  const removed = await Blogs.deleteById(req.params.id);
  if (!removed) return res.status(404).json({ message: 'Blog not found' });
  res.json({ message: 'Deleted' });
});

export default router;
