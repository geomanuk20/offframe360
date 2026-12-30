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
  Testimonials,
  Blogs,
} from '../models/index.js';

export async function seedDatabase() {
  const userCount = await Users.count();
  if (userCount > 0) return;

  console.log('🌱 Seeding OFFFRAME360 initial agency data...');

  const adminPassword = await bcrypt.hash('admin123', 10);
  const clientPassword = await bcrypt.hash('client123', 10);

  const admin = await Users.create({
    name: 'Aarav Mehta',
    email: 'admin@offframe360.com',
    password: adminPassword,
    role: 'admin',
    company: 'OFFFRAME360',
    designation: 'Founder & Creative Director',
    phone: '+91 98765 43210',
  });

  const client1 = await Users.create({
    name: 'Riya Kapoor',
    email: 'client@brand.com',
    password: clientPassword,
    role: 'client',
    company: 'Veloce Roasters',
    designation: 'Head of Growth',
    phone: '+91 98201 11223',
  });

  const client2 = await Users.create({
    name: 'Kabir Sharma',
    email: 'kabir@auraskin.in',
    password: clientPassword,
    role: 'client',
    company: 'Aura Botanics',
    designation: 'Co-Founder',
    phone: '+91 98112 44556',
  });

  await Users.create({
    name: 'Zoya Khan',
    email: 'zoya@offframe360.com',
    password: adminPassword,
    role: 'employee',
    company: 'OFFFRAME360',
    designation: 'Lead Video Editor & Colorist',
    phone: '+91 99887 76655',
  });

  await Users.create({
    name: 'Devansh Nair',
    email: 'devansh@offframe360.com',
    password: adminPassword,
    role: 'employee',
    company: 'OFFFRAME360',
    designation: 'Performance Marketing Strategist',
    phone: '+91 97654 32109',
  });

  await Services.insertMany([
    {
      title: 'Videography',
      slug: 'videography',
      tagline: 'Cinematic storytelling that commands attention.',
      description:
        'Corporate videos, promotional films, brand documentaries, live events, product shoots, and high-retention short-form reels.',
      deliverables: ['4K Cinema Camera Production', 'Product & Studio Shoots', 'Event Coverage', 'Short-Form Reels'],
      icon: 'Video',
      image: 'https://images.unsplash.com/photo-1579632652768-6cb9dcf85912?auto=format&fit=crop&w=1000&q=80',
      startingPrice: 14999,
      featured: true,
    },
    {
      title: 'Digital Marketing',
      slug: 'digital-marketing',
      tagline: 'Full-funnel growth engines for ambitious brands.',
      description:
        'Social media management, editorial content strategy, technical & content SEO, and measurable brand growth.',
      deliverables: ['Social Media Management', 'Content Strategy', 'SEO Optimization', 'Monthly Growth Reports'],
      icon: 'TrendingUp',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80',
      startingPrice: 9999,
      featured: true,
    },
    {
      title: 'Meta Ads',
      slug: 'meta-ads',
      tagline: 'Precision-targeted campaigns built for ROAS.',
      description:
        'Facebook and Instagram advertising, high-intent lead generation funnels, conversion tracking, and dynamic retargeting.',
      deliverables: ['Ad Creative Testing', 'Lead Generation Funnels', 'Pixel & CAPI Setup', 'Retargeting Sequences'],
      icon: 'Target',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
      startingPrice: 12999,
      featured: true,
    },
    {
      title: 'Branding & Graphic Design',
      slug: 'branding-graphic-design',
      tagline: 'Visual identities that refuse to blend in.',
      description:
        'Logo systems, brand guidelines, campaign posters, packaging, and scroll-stopping advertising creatives.',
      deliverables: ['Logo & Visual Identity', 'Brand Guidelines', 'Ad Creatives & Posters', 'Social Templates'],
      icon: 'Palette',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1000&q=80',
      startingPrice: 14999,
      featured: true,
    },
    {
      title: 'Video Editing',
      slug: 'video-editing',
      tagline: 'Rhythm, colour, and motion engineered for retention.',
      description:
        'High-paced reels, YouTube long-form edits, DaVinci Resolve colour grading, sound design, and custom motion graphics.',
      deliverables: ['Reels & Shorts Editing', 'YouTube Long-Form', 'Colour Grading', '2D/3D Motion Graphics'],
      icon: 'Film',
      image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1000&q=80',
      startingPrice: 9999,
      featured: true,
    },
    {
      title: 'Web Development',
      slug: 'web-development',
      tagline: 'Fast, interactive digital experiences that convert.',
      description:
        'Custom business websites, high-converting landing pages, e-commerce storefronts, and full-stack MERN applications.',
      deliverables: ['Custom React / MERN Apps', 'Landing Pages', 'E-Commerce Storefronts', 'Performance & SEO'],
      icon: 'Code2',
      image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=1000&q=80',
      startingPrice: 24999,
      featured: true,
    },
  ]);

  await Packages.insertMany([
    {
      name: 'Starter',
      price: 9999,
      billingCycle: 'Per month',
      description: 'Ideal for emerging brands establishing a consistent visual presence.',
      features: ['8 social media posts', '2 reels', 'Content planning', 'Monthly report'],
      popular: false,
      ctaText: 'Start with Starter',
    },
    {
      name: 'Growth',
      price: 19999,
      billingCycle: 'Per month',
      description: 'Built for scaling businesses combining content velocity with paid acquisition.',
      features: ['12 social media posts', '4 reels', 'Meta Ads management', 'Monthly analytics'],
      popular: true,
      ctaText: 'Scale with Growth',
    },
    {
      name: 'Premium',
      price: 34999,
      billingCycle: 'Per month',
      description: 'Your dedicated 360° creative production & performance marketing unit.',
      features: ['20 social media posts', '8 reels', 'Campaign management', 'Brand strategy'],
      popular: false,
      ctaText: 'Go Full 360°',
    },
  ]);

  await Portfolios.insertMany([
    {
      title: 'Veloce Cold Brew Launch Film',
      client: 'Veloce Roasters',
      category: 'Videography',
      thumbnail: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1000&q=80',
      summary: 'A high-speed commercial film & 12-reel social rollout for Veloce Roasters flagship summer launch.',
      results: ['1.8M organic + paid views', '4.2x ROAS on Meta launch ads', '+64% D2C storefront sales'],
      tags: ['Commercial Film', 'Reels', 'Color Grading'],
      isCaseStudy: true,
      metrics: { reach: '1.8M', roas: '4.2x', conversionLift: '+64%' },
    },
    {
      title: 'Aura Botanics Rebrand & Packaging',
      client: 'Aura Botanics',
      category: 'Branding & Graphic Design',
      thumbnail: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1000&q=80',
      summary: 'Complete visual identity overhaul, typography system, and minimalist skincare packaging architecture.',
      results: ['Featured in Design India', '2.3x retail shelf pickup', '38% lower CPA on new creatives'],
      tags: ['Identity', 'Packaging', 'Art Direction'],
      isCaseStudy: true,
      metrics: { reach: '920K', roas: '3.6x', conversionLift: '+38%' },
    },
    {
      title: 'Kinetix Fitness Meta Lead Engine',
      client: 'Kinetix Studio',
      category: 'Meta Ads',
      thumbnail: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=80',
      summary: 'Hyper-local Instagram & Facebook lead generation funnel driving qualified trial bookings.',
      results: ['1,420 qualified leads in 60 days', '₹48 cost per lead', '72% studio show-up rate'],
      tags: ['Meta Ads', 'Lead Gen', 'Retargeting'],
      isCaseStudy: true,
      metrics: { reach: '640K', roas: '5.1x', conversionLift: '+112%' },
    },
    {
      title: 'Monolith Architecture Web Platform',
      client: 'Monolith Studio',
      category: 'Web Development',
      thumbnail: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
      summary: 'Bespoke React + GSAP showcase website with interactive 3D-inspired project galleries.',
      results: ['99 Lighthouse Performance', '3.1x inquiry conversion rate', '<0.8s First Contentful Paint'],
      tags: ['React', 'GSAP', 'UI/UX'],
      isCaseStudy: false,
      metrics: { reach: '210K', roas: 'N/A', conversionLift: '+210%' },
    },
    {
      title: 'Drift Motorsports Documentary Cut',
      client: 'Drift India',
      category: 'Video Editing',
      thumbnail: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1000&q=80',
      summary: 'Adrenaline-charged YouTube documentary edit, sound design, and custom HUD motion graphics.',
      results: ['480K YouTube views', '68% average view duration', '24K new subscribers'],
      tags: ['YouTube', 'Motion Graphics', 'Sound Design'],
      isCaseStudy: false,
      metrics: { reach: '480K', roas: 'N/A', conversionLift: '+85%' },
    },
    {
      title: 'Saffron & Salt Omnichannel Growth',
      client: 'Saffron & Salt',
      category: 'Digital Marketing',
      thumbnail: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80',
      summary: 'Full-stack social calendar, influencer seeding, and local SEO for a modern dining collective.',
      results: ['320% organic reach growth', 'Top 3 Google Maps ranking', '45% repeat diner rate'],
      tags: ['Social Strategy', 'SEO', 'Content'],
      isCaseStudy: false,
      metrics: { reach: '510K', roas: '3.9x', conversionLift: '+52%' },
    },
  ]);

  await Projects.insertMany([
    {
      title: 'Q1 Brand Film & Reels Sprint',
      clientId: String(client1._id),
      clientName: client1.name,
      company: client1.company,
      serviceType: 'Videography & Video Editing',
      status: 'review',
      progress: 82,
      deadline: '2027-01-15',
      assignedTeam: ['Aarav Mehta', 'Zoya Khan'],
      deliverables: [
        {
          _id: 'del-101',
          title: 'Hero Launch Reel (4K 9:16)',
          type: 'video',
          previewUrl: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
          status: 'pending',
          feedback: '',
        },
        {
          _id: 'del-102',
          title: 'Summer Roast Campaign Poster Set',
          type: 'poster',
          previewUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80',
          status: 'approved',
          feedback: 'Typography looks super crisp!',
        },
        {
          _id: 'del-103',
          title: 'Behind-the-Scenes Founder Cut',
          type: 'video',
          previewUrl: 'https://images.unsplash.com/photo-1579632652768-6cb9dcf85912?auto=format&fit=crop&w=800&q=80',
          status: 'pending',
          feedback: '',
        },
      ],
      supportTickets: [
        {
          _id: 'tkt-1',
          subject: 'Add subtitle file for LinkedIn cut',
          message: 'Can we export an SRT and burned-in caption version for the founder cut?',
          status: 'in_progress',
          createdAt: new Date().toISOString(),
        },
      ],
    },
    {
      title: 'D2C Meta Ads & Landing Page',
      clientId: String(client1._id),
      clientName: client1.name,
      company: client1.company,
      serviceType: 'Meta Ads & Web Development',
      status: 'in_production',
      progress: 55,
      deadline: '2027-01-28',
      assignedTeam: ['Devansh Nair', 'Aarav Mehta'],
      deliverables: [
        {
          _id: 'del-104',
          title: 'Conversion Landing Page Wireframe',
          type: 'web',
          previewUrl: 'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=800&q=80',
          status: 'approved',
          feedback: 'Approved for dev handoff.',
        },
      ],
      supportTickets: [],
    },
    {
      title: 'Aura Skincare Identity Refresh',
      clientId: String(client2._id),
      clientName: client2.name,
      company: client2.company,
      serviceType: 'Branding & Graphic Design',
      status: 'completed',
      progress: 100,
      deadline: '2026-12-20',
      assignedTeam: ['Aarav Mehta'],
      deliverables: [
        {
          _id: 'del-105',
          title: 'Brand Book & Logo Suite',
          type: 'poster',
          previewUrl: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80',
          status: 'approved',
          feedback: 'Final files received.',
        },
      ],
      supportTickets: [],
    },
  ]);

  await Campaigns.insertMany([
    {
      name: 'Veloce Cold Brew — Meta Conversion',
      clientId: String(client1._id),
      clientName: client1.company,
      platform: 'Meta Ads',
      status: 'active',
      budget: 75000,
      spent: 54200,
      impressions: 842000,
      clicks: 24100,
      leads: 685,
      roas: 4.2,
      monthlySeries: [
        { month: 'Sep', impressions: 140000, leads: 110, spend: 11000 },
        { month: 'Oct', impressions: 210000, leads: 165, spend: 13500 },
        { month: 'Nov', impressions: 245000, leads: 195, spend: 14800 },
        { month: 'Dec', impressions: 247000, leads: 215, spend: 14900 },
      ],
    },
    {
      name: 'Aura Botanics — Retargeting Funnel',
      clientId: String(client2._id),
      clientName: client2.company,
      platform: 'Instagram & Facebook',
      status: 'active',
      budget: 50000,
      spent: 38900,
      impressions: 410000,
      clicks: 12800,
      leads: 390,
      roas: 3.8,
      monthlySeries: [
        { month: 'Sep', impressions: 80000, leads: 65, spend: 8200 },
        { month: 'Oct', impressions: 98000, leads: 92, spend: 9500 },
        { month: 'Nov', impressions: 112000, leads: 110, spend: 10200 },
        { month: 'Dec', impressions: 120000, leads: 123, spend: 11000 },
      ],
    },
  ]);

  const inv1 = await Invoices.create({
    invoiceNumber: 'INV-OFF-2026-041',
    clientId: String(client1._id),
    clientName: `${client1.name} (${client1.company})`,
    projectTitle: 'Growth Package — December Retainer',
    type: 'invoice',
    amount: 19999,
    tax: 3600,
    totalAmount: 23599,
    dueDate: '2027-01-05',
    status: 'unpaid',
    items: [
      { description: 'Growth Monthly Retainer (12 Posts, 4 Reels, Meta Ads)', qty: 1, rate: 19999 },
      { description: 'GST (18%)', qty: 1, rate: 3600 },
    ],
  });

  const inv2 = await Invoices.create({
    invoiceNumber: 'INV-OFF-2026-032',
    clientId: String(client1._id),
    clientName: `${client1.name} (${client1.company})`,
    projectTitle: 'Hero Product Shoot & Launch Film',
    type: 'invoice',
    amount: 34999,
    tax: 6300,
    totalAmount: 41299,
    dueDate: '2026-12-10',
    status: 'paid',
    items: [
      { description: 'Full-Day Commercial Shoot + 4K Edit', qty: 1, rate: 34999 },
      { description: 'GST (18%)', qty: 1, rate: 6300 },
    ],
  });

  await Invoices.create({
    invoiceNumber: 'QUO-OFF-2027-008',
    clientId: String(client1._id),
    clientName: `${client1.name} (${client1.company})`,
    projectTitle: 'Q1 Custom E-Commerce Microsite',
    type: 'quotation',
    amount: 45000,
    tax: 8100,
    totalAmount: 53100,
    dueDate: '2027-01-20',
    status: 'unpaid',
    items: [
      { description: 'Custom React + Headless Storefront', qty: 1, rate: 45000 },
      { description: 'GST (18%)', qty: 1, rate: 8100 },
    ],
  });

  await Payments.create({
    invoiceId: String(inv2._id),
    invoiceNumber: inv2.invoiceNumber,
    clientId: String(client1._id),
    clientName: client1.company,
    amount: inv2.totalAmount,
    method: 'Razorpay UPI',
    transactionId: 'pay_OFF360_9928172',
    status: 'success',
  });

  await Enquiries.insertMany([
    {
      name: 'Vikramaditya Rao',
      email: 'vikram@novaev.in',
      phone: '+91 99001 22334',
      company: 'Nova EV Mobility',
      serviceInterest: 'Videography + Meta Ads',
      budget: '₹50,000 - ₹1,00,000',
      message: 'Looking for a launch film and paid lead generation campaign for our new urban e-scooter.',
      status: 'new',
    },
    {
      name: 'Sneha Iyer',
      email: 'sneha@lumenjewelry.co',
      phone: '+91 98450 77889',
      company: 'Lumen Fine Jewelry',
      serviceInterest: 'Premium Package (₹34,999/mo)',
      budget: '₹35,000/month',
      message: 'Need end-to-end Instagram reels, festive campaign shoots, and Meta retargeting.',
      status: 'proposal_sent',
    },
  ]);

  await Testimonials.insertMany([
    {
      clientName: 'Riya Kapoor',
      role: 'Head of Growth',
      company: 'Veloce Roasters',
      quote:
        'OFFFRAME360 transformed our product launches. Their reels and Meta Ads system took our D2C revenue up 64% in a single quarter.',
      rating: 5,
    },
    {
      clientName: 'Kabir Sharma',
      role: 'Co-Founder',
      company: 'Aura Botanics',
      quote:
        'Rarely do you find an agency that nails both high-fashion art direction and hard performance metrics. Every rupee spent is tracked.',
      rating: 5,
    },
    {
      clientName: 'Ananya Deshmukh',
      role: 'Marketing Lead',
      company: 'Kinetix Studio',
      quote:
        'From our new website to 1,400+ qualified leads in two months, OFFFRAME360 operates like an in-house growth team.',
      rating: 5,
    },
  ]);

  await Blogs.insertMany([
    {
      title: 'Why Hook Retention in the First 1.8 Seconds Decides Your Meta Ad ROAS',
      slug: 'hook-retention-meta-ad-roas',
      category: 'Meta Ads',
      author: 'Devansh Nair',
      readTime: '4 min read',
      coverImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
      excerpt:
        'Creative is the new targeting. Learn how visual pattern interrupts and kinetic typography slash CPMs.',
      content:
        'In modern Meta advertising, broad targeting paired with high-signal creative outperforms micro-segmented audiences. At OFFFRAME360, we structure every reel and video ad around a 3-part retention curve: a 1.8-second visual hook, a problem-agitation bridge, and a frictionless CTA. By testing 4 distinct opening frames per concept, brands routinely see 30-45% drops in cost per acquisition.',
      published: true,
    },
    {
      title: 'Designing Dark-Mode Brand Systems That Feel Cinematic, Not Generic',
      slug: 'dark-mode-brand-systems',
      category: 'Branding',
      author: 'Aarav Mehta',
      readTime: '5 min read',
      coverImage: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1000&q=80',
      excerpt:
        'How contrast ratios, neon accent discipline, and editorial typography elevate digital-first brands.',
      content:
        'Dark surfaces (#101010 and #252525) give photography and video immediate theatrical depth. The secret is restraint: reserve high-energy accents like Neon Lime (#D5FA38) strictly for primary actions, active states, and key metrics so the eye knows exactly where to land.',
      published: true,
    },
    {
      title: 'The 2027 Content Engine: Turning 1 Studio Shoot into 18 Multi-Platform Assets',
      slug: 'content-engine-repurposing',
      category: 'Videography',
      author: 'Zoya Khan',
      readTime: '6 min read',
      coverImage: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1000&q=80',
      excerpt:
        'A production blueprint for maximizing every shoot day across Reels, YouTube, Meta Ads, and web banners.',
      content:
        'Smart brands do not shoot for a single platform. By framing in 4K open-gate and scripting modular soundbites, one 6-hour production day yields a flagship hero film, 8 vertical reels, 6 ad hook variations, and crisp high-res stills for your landing pages.',
      published: true,
    },
  ]);

  console.log('✅ Seed complete! Demo credentials: admin@offframe360.com / admin123 | client@brand.com / client123');
}
