import express from 'express';
import { Services, Portfolios, Packages, Testimonials, Blogs, Enquiries } from '../models/index.js';

const router = express.Router();

router.get('/services', async (_req, res) => {
  const items = await Services.find({}, { createdAt: 1 });
  res.json(items);
});

router.get('/portfolios', async (req, res) => {
  const { category, caseStudy } = req.query;
  const filter = {};
  if (category && category !== 'All') filter.category = category;
  if (caseStudy === 'true') filter.isCaseStudy = true;
  const items = await Portfolios.find(filter);
  res.json(items);
});

router.get('/packages', async (_req, res) => {
  const items = await Packages.find({}, { price: 1 });
  res.json(items);
});

router.get('/testimonials', async (_req, res) => {
  const items = await Testimonials.find();
  res.json(items);
});

router.get('/blogs', async (_req, res) => {
  const items = await Blogs.find({ published: true });
  res.json(items);
});

router.post('/enquiries', async (req, res) => {
  try {
    const { name, email, phone, company, serviceInterest, budget, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ message: 'Name, email, and project message are required' });
    }
    const created = await Enquiries.create({
      name,
      email,
      phone: phone || '',
      company: company || '',
      serviceInterest: serviceInterest || 'Full 360° Agency',
      budget: budget || '₹20,000 - ₹50,000',
      message,
      status: 'new',
    });
    res.status(201).json({
      message: 'Enquiry received! Our creative strategist will reach out within 24 hours.',
      enquiry: created,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
