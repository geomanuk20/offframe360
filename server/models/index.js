import mongoose from 'mongoose';
import { createRepository } from '../utils/repository.js';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['admin', 'employee', 'client'], default: 'client' },
    company: { type: String, default: '' },
    phone: { type: String, default: '' },
    designation: { type: String, default: '' },
    avatar: { type: String, default: '' },
    status: { type: String, enum: ['active', 'inactive'], default: 'active' },
  },
  { timestamps: true }
);

const serviceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true },
    tagline: { type: String, default: '' },
    description: { type: String, required: true },
    deliverables: [String],
    icon: { type: String, default: 'Video' },
    image: { type: String, default: '' },
    startingPrice: { type: Number, default: 9999 },
    featured: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const enquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, default: '' },
    company: { type: String, default: '' },
    serviceInterest: { type: String, default: 'Full 360° Agency' },
    budget: { type: String, default: '₹20,000 - ₹50,000' },
    message: { type: String, required: true },
    status: { type: String, enum: ['new', 'contacted', 'proposal_sent', 'converted', 'archived'], default: 'new' },
  },
  { timestamps: true }
);

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    clientId: { type: String, required: true },
    clientName: { type: String, default: '' },
    company: { type: String, default: '' },
    serviceType: { type: String, required: true },
    status: {
      type: String,
      enum: ['discovery', 'in_production', 'review', 'completed'],
      default: 'in_production',
    },
    progress: { type: Number, default: 0, min: 0, max: 100 },
    deadline: { type: String, default: '' },
    assignedTeam: [String],
    deliverables: [
      {
        _id: String,
        title: String,
        type: { type: String, default: 'video' }, // video | poster | web | report
        previewUrl: String,
        status: { type: String, enum: ['pending', 'approved', 'revision_requested'], default: 'pending' },
        feedback: { type: String, default: '' },
      },
    ],
    supportTickets: [
      {
        _id: String,
        subject: String,
        message: String,
        status: { type: String, default: 'open' },
        createdAt: String,
      },
    ],
  },
  { timestamps: true }
);

const portfolioSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    client: { type: String, required: true },
    category: { type: String, required: true },
    thumbnail: { type: String, required: true },
    videoUrl: { type: String, default: '' },
    summary: { type: String, required: true },
    results: [String],
    tags: [String],
    isCaseStudy: { type: Boolean, default: false },
    metrics: {
      reach: String,
      roas: String,
      conversionLift: String,
    },
  },
  { timestamps: true }
);

const packageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true },
    billingCycle: { type: String, default: 'Per month' },
    description: { type: String, default: '' },
    features: [String],
    popular: { type: Boolean, default: false },
    ctaText: { type: String, default: 'Get Started' },
  },
  { timestamps: true }
);

const campaignSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    clientId: { type: String, required: true },
    clientName: { type: String, default: '' },
    platform: { type: String, default: 'Meta Ads' },
    status: { type: String, enum: ['active', 'paused', 'completed'], default: 'active' },
    budget: { type: Number, default: 0 },
    spent: { type: Number, default: 0 },
    impressions: { type: Number, default: 0 },
    clicks: { type: Number, default: 0 },
    leads: { type: Number, default: 0 },
    roas: { type: Number, default: 0 },
    monthlySeries: [
      {
        month: String,
        impressions: Number,
        leads: Number,
        spend: Number,
      },
    ],
  },
  { timestamps: true }
);

const invoiceSchema = new mongoose.Schema(
  {
    invoiceNumber: { type: String, required: true },
    clientId: { type: String, required: true },
    clientName: { type: String, default: '' },
    projectTitle: { type: String, default: '' },
    type: { type: String, enum: ['invoice', 'quotation'], default: 'invoice' },
    amount: { type: Number, required: true },
    tax: { type: Number, default: 0 },
    totalAmount: { type: Number, required: true },
    dueDate: { type: String, default: '' },
    status: { type: String, enum: ['unpaid', 'paid', 'overdue'], default: 'unpaid' },
    items: [
      {
        description: String,
        qty: Number,
        rate: Number,
      },
    ],
  },
  { timestamps: true }
);

const paymentSchema = new mongoose.Schema(
  {
    invoiceId: { type: String, required: true },
    invoiceNumber: { type: String, default: '' },
    clientId: { type: String, required: true },
    clientName: { type: String, default: '' },
    amount: { type: Number, required: true },
    method: { type: String, default: 'Razorpay' },
    transactionId: { type: String, required: true },
    status: { type: String, enum: ['success', 'pending', 'failed'], default: 'success' },
  },
  { timestamps: true }
);

const testimonialSchema = new mongoose.Schema(
  {
    clientName: { type: String, required: true },
    role: { type: String, required: true },
    company: { type: String, required: true },
    quote: { type: String, required: true },
    rating: { type: Number, default: 5 },
    avatar: { type: String, default: '' },
  },
  { timestamps: true }
);

const blogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true },
    category: { type: String, required: true },
    author: { type: String, default: 'OFFFRAME360 Editorial' },
    readTime: { type: String, default: '5 min read' },
    coverImage: { type: String, default: '' },
    excerpt: { type: String, required: true },
    content: { type: String, required: true },
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const UserModel = mongoose.models.User || mongoose.model('User', userSchema);
const ServiceModel = mongoose.models.Service || mongoose.model('Service', serviceSchema);
const EnquiryModel = mongoose.models.Enquiry || mongoose.model('Enquiry', enquirySchema);
const ProjectModel = mongoose.models.Project || mongoose.model('Project', projectSchema);
const PortfolioModel = mongoose.models.Portfolio || mongoose.model('Portfolio', portfolioSchema);
const PackageModel = mongoose.models.Package || mongoose.model('Package', packageSchema);
const CampaignModel = mongoose.models.Campaign || mongoose.model('Campaign', campaignSchema);
const InvoiceModel = mongoose.models.Invoice || mongoose.model('Invoice', invoiceSchema);
const PaymentModel = mongoose.models.Payment || mongoose.model('Payment', paymentSchema);
const TestimonialModel = mongoose.models.Testimonial || mongoose.model('Testimonial', testimonialSchema);
const BlogModel = mongoose.models.Blog || mongoose.model('Blog', blogSchema);

export const Users = createRepository('users', UserModel);
export const Services = createRepository('services', ServiceModel);
export const Enquiries = createRepository('enquiries', EnquiryModel);
export const Projects = createRepository('projects', ProjectModel);
export const Portfolios = createRepository('portfolios', PortfolioModel);
export const Packages = createRepository('packages', PackageModel);
export const Campaigns = createRepository('campaigns', CampaignModel);
export const Invoices = createRepository('invoices', InvoiceModel);
export const Payments = createRepository('payments', PaymentModel);
export const Testimonials = createRepository('testimonials', TestimonialModel);
export const Blogs = createRepository('blogs', BlogModel);
