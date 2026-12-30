import express from 'express';
import { Projects, Campaigns, Invoices, Payments } from '../models/index.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.get('/projects', async (req, res) => {
  const filter = req.user.role === 'admin' ? {} : { clientId: String(req.user._id) };
  const projects = await Projects.find(filter);
  res.json(projects);
});

router.patch('/projects/:id/deliverables/:deliverableId', async (req, res) => {
  try {
    const { status, feedback } = req.body;
    const project = await Projects.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found' });
    if (req.user.role !== 'admin' && String(project.clientId) !== String(req.user._id)) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    const updatedDeliverables = (project.deliverables || []).map((d) =>
      String(d._id) === String(req.params.deliverableId)
        ? { ...d, status: status || d.status, feedback: feedback ?? d.feedback }
        : d
    );
    const updated = await Projects.updateById(project._id, { deliverables: updatedDeliverables });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/projects/:id/support', async (req, res) => {
  try {
    const { subject, message } = req.body;
    if (!subject || !message) {
      return res.status(400).json({ message: 'Subject and message are required' });
    }
    const project = await Projects.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found' });
    if (req.user.role !== 'admin' && String(project.clientId) !== String(req.user._id)) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    const ticket = {
      _id: `tkt-${Date.now()}`,
      subject,
      message,
      status: 'open',
      createdAt: new Date().toISOString(),
    };
    const updated = await Projects.updateById(project._id, {
      supportTickets: [ticket, ...(project.supportTickets || [])],
    });
    res.status(201).json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/campaigns', async (req, res) => {
  const filter = req.user.role === 'admin' ? {} : { clientId: String(req.user._id) };
  const campaigns = await Campaigns.find(filter);
  res.json(campaigns);
});

router.get('/invoices', async (req, res) => {
  const filter = req.user.role === 'admin' ? {} : { clientId: String(req.user._id) };
  const invoices = await Invoices.find(filter);
  res.json(invoices);
});

router.get('/payments', async (req, res) => {
  const filter = req.user.role === 'admin' ? {} : { clientId: String(req.user._id) };
  const payments = await Payments.find(filter);
  res.json(payments);
});

router.post('/invoices/:id/pay', async (req, res) => {
  try {
    const invoice = await Invoices.findById(req.params.id);
    if (!invoice) return res.status(404).json({ message: 'Invoice not found' });
    if (req.user.role !== 'admin' && String(invoice.clientId) !== String(req.user._id)) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    if (invoice.status === 'paid') {
      return res.status(400).json({ message: 'Invoice is already paid' });
    }
    const updatedInvoice = await Invoices.updateById(invoice._id, { status: 'paid' });
    const payment = await Payments.create({
      invoiceId: String(invoice._id),
      invoiceNumber: invoice.invoiceNumber,
      clientId: String(invoice.clientId),
      clientName: invoice.clientName,
      amount: invoice.totalAmount,
      method: req.body.method || 'Razorpay Checkout',
      transactionId: `pay_OFF360_${Date.now()}`,
      status: 'success',
    });
    res.json({ invoice: updatedInvoice, payment });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
