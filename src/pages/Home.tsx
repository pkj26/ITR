import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  ArrowRight,
  Phone,
  MessageCircle,
  MapPin,
  Mail,
  Clock,
  ExternalLink,
  Calculator,
  Home as HomeIcon,
  Percent,
  TrendingUp,
  PieChart,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  Building2,
  FileText
} from 'lucide-react';
import {
  GSTCalculator,
  SIPCalculator,
  HRACalculator,
  IncomeTaxCalculator,
  CapitalGainsCalculator
} from '../components/Calculators';
import SEO from '../components/SEO';
import GSTLeadHub from '../components/GSTLeadHub';
import heroOfficeImg from '../assets/images/jaipur_ca_office_hero_1797691683828.jpg';
import businessGstImg from '../assets/images/jaipur_business_gst_1797691684279.jpg';
import startupAdvisoryImg from '../assets/images/jaipur_startup_advisory_1797691684632.jpg';

type PricingCategory = 'gst' | 'itr' | 'business';

interface PricingPlan {
  name: string;
  tagline: string;
  price: string;
  note: string;
  features: string[];
  ctaLabel: string;
  whatsappService: string;
  featured?: boolean;
  link?: string;
}

const PRICING_PLANS: Record<PricingCategory, PricingPlan[]> = {
  gst: [
    {
      name: 'New GST Registration',
      tagline: 'Fast GSTIN for Jaipur shops, traders & online sellers.',
      price: '₹1,499',
      note: 'One-time fee',
      features: [
        'REG-01 preparation & HSN/SAC code selection',
        'Aadhaar authentication & officer query reply',
        'ARN tracking until GSTIN certificate approval'
      ],
      ctaLabel: 'Start GST Registration',
      whatsappService: 'New GST Registration (₹1,499)',
      link: '/gst-registration-vidyadhar-nagar-jaipur'
    },
    {
      name: 'Monthly GST Returns',
      tagline: 'GSTR-1 & GSTR-3B filing with ITC matching.',
      price: '₹7,999',
      note: 'Per year',
      featured: true,
      features: [
        'Monthly or quarterly GSTR-1 & GSTR-3B filing',
        'GSTR-2B Input Tax Credit reconciliation',
        'Dedicated CA support & deadline reminders'
      ],
      ctaLabel: 'Get GST Return Plan',
      whatsappService: 'Monthly GST Returns (₹7,999/yr)',
      link: '/gst-return-filing-jaipur'
    },
    {
      name: 'Nil GST Return Filing',
      tagline: 'Keep inactive GSTIN active & avoid ₹50/day late fees.',
      price: '₹1,999',
      note: 'Per year',
      features: [
        'Timely monthly or QRMP Nil filings',
        'Prevents suo-moto GSTIN cancellation',
        'Annual filing confirmation receipts'
      ],
      ctaLabel: 'Book Nil Return Plan',
      whatsappService: 'Nil GST Return Filing (₹1,999/yr)',
      link: '/gst-registration-services-jaipur'
    }
  ],
  itr: [
    {
      name: 'Salaried Individual ITR',
      tagline: 'Form 16, bank interest, FD & HRA deduction review.',
      price: '₹499',
      note: 'Flat CA fee',
      features: [
        'Single or multiple Form 16 reconciliation',
        'AIS, TIS & Form 26AS cross-verification',
        'Old vs New regime comparison for max refund'
      ],
      ctaLabel: 'File Salaried ITR',
      whatsappService: 'Salaried Individual ITR (₹499)',
      link: '/income-tax-filing-for-salaried-employees-online-india'
    },
    {
      name: 'Capital Gains & Crypto',
      tagline: 'Shares, Mutual Funds, property sale & VDA tax.',
      price: '₹1,499',
      note: 'Flat CA fee',
      featured: true,
      features: [
        'Includes all Salaried ITR checks',
        'STCG, LTCG & dividend schedule preparation',
        'Broker P&L & crypto transaction reporting'
      ],
      ctaLabel: 'File Capital Gains ITR',
      whatsappService: 'Capital Gains & Crypto ITR (₹1,499)',
      link: '/itr-filing-jaipur'
    },
    {
      name: 'Business, Coaching & Rental',
      tagline: 'Freelancers, tuition centers, shopkeepers & F&O.',
      price: '₹2,499',
      note: 'Flat CA fee',
      features: [
        'ITR-3 / ITR-4 selection for rental + coaching income',
        'Presumptive tax (44AD / 44ADA) optimization',
        'Balance sheet & P&L statement preparation'
      ],
      ctaLabel: 'File Business ITR',
      whatsappService: 'Business & Rental Coaching ITR (₹2,499)',
      link: '/itr-filing-for-freelancers-india'
    }
  ],
  business: [
    {
      name: 'Trademark Registration',
      tagline: 'Protect your brand name, logo & slogan in Jaipur.',
      price: '₹1,999',
      note: '+ Govt fees',
      featured: true,
      features: [
        'IP India class & availability search',
        'Form TM-A drafting & online filing',
        'Use the ™ symbol immediately after filing'
      ],
      ctaLabel: 'Register Trademark',
      whatsappService: 'Trademark Registration Jaipur (₹1,999 + Govt fees)',
      link: '/trademark-registration-jaipur'
    },
    {
      name: 'Private Limited Company',
      tagline: 'End-to-end MCA SPICe+ incorporation for startups.',
      price: '₹7,999',
      note: '+ Govt fees',
      features: [
        'DIN & Class 3 DSC for 2 directors',
        'Name approval, MOA, AOA drafting',
        'COI, PAN, TAN & bank account support'
      ],
      ctaLabel: 'Incorporate Pvt Ltd',
      whatsappService: 'Private Limited Company Registration (₹7,999 + Govt fees)',
      link: '/private-limited-company-registration-online-india'
    },
    {
      name: 'LLP Registration',
      tagline: 'Flexible partnership with limited liability protection.',
      price: '₹4,999',
      note: '+ Govt fees',
      features: [
        'DIN & DSC for 2 designated partners',
        'Custom LLP Agreement drafting',
        'Certificate of Incorporation & PAN/TAN'
      ],
      ctaLabel: 'Register LLP',
      whatsappService: 'LLP Registration (₹4,999 + Govt fees)',
      link: '/llp-registration-online-india'
    }
  ]
};

const JAIPUR_GUIDES = [
  {
    kicker: 'Brand Protection · Jaipur',
    title: 'Trademark Registration in Jaipur: Cost, Classes & TM-A Filing',
    summary: 'Complete fee breakup (₹1,999 professional fee + govt fee), IP India class selection, and objection support for Jaipur brands.',
    to: '/trademark-registration-jaipur'
  },
  {
    kicker: 'E-Commerce · GST',
    title: 'How to Get a GST Number for an Online Business',
    summary: 'Mandatory rules for Amazon, Flipkart & Meesho sellers, documents required, and step-by-step REG-01 approval timeline.',
    to: '/how-to-get-gst-number-for-online-business'
  },
  {
    kicker: 'Local Office · Vidyadhar Nagar',
    title: 'CA in Vidyadhar Nagar (Vidhyadhar Nagar), Jaipur',
    summary: 'Visit our office at F51 Alankar Plaza, Central Spine for personal ITR, business accounting, tax audits, and notice replies.',
    to: '/ca-in-vidyadhar-nagar-jaipur'
  },
  {
    kicker: 'GST Support · Jaipur 302039',
    title: 'GST Registration & Office Support in Vidyadhar Nagar',
    summary: 'Local guidance for new GSTIN applications, physical verification clarifications, and GST office documentation in Vidyadhar Nagar.',
    to: '/gst-registration-vidyadhar-nagar-jaipur'
  },
  {
    kicker: 'Income Tax · Refunds',
    title: 'How to Check Your ITR Refund Status Online',
    summary: 'Track refund status via PAN on the e-Filing portal and fix failed or adjusted refunds with a pre-validated bank account.',
    to: '/how-to-check-itr-refund-status-online'
  },
  {
    kicker: 'ITR Filing · Jaipur',
    title: 'ITR Filing for Salaried, Rental & Coaching Income',
    summary: 'Understand whether to file ITR-3 or ITR-4 when combining tuition/coaching earnings with rental property income.',
    to: '/itr-filing-jaipur'
  },
  {
    kicker: 'Jaipur · Mansarovar',
    title: 'Tax Consultant in Mansarovar, Jaipur (ITR & GST)',
    summary: 'WhatsApp or walk-in CA support for Mansarovar shops, coaching centres, traders & salaried residents with flat upfront fees.',
    to: '/tax-consultant-in-mansarovar-jaipur'
  },
  {
    kicker: 'Business Setup · Online',
    title: 'Online Partnership Firm & E-Registration Guide',
    summary: 'Partnership deed drafting, stamp duty, firm PAN card, and online Registrar of Firms (ROF) e-registration explained.',
    to: '/partnership-firm-registration-online-india'
  },
  {
    kicker: 'Company Setup · Cost',
    title: 'Cheapest Company Registration Cost in India',
    summary: 'Compare upfront fees for Pvt Ltd, LLP, OPC & Partnership firm registration with DSC, DIN, and PAN included.',
    to: '/cheapest-company-registration-online-india'
  }
];

const FAQS = [
  {
    question: 'What is KarSeva?',
    answer:
      'KarSeva is a Chartered Accountant and tax compliance firm headquartered at F51 Alankar Plaza, Central Spine, Vidyadhar Nagar, Jaipur (Rajasthan 302039). We serve local businesses, traders, coaching institutes, startups, and salaried professionals across Jaipur and India with GST registration, online ITR filing, trademark registration, company incorporation, and tax notice replies.'
  },
  {
    question: 'Which ITR form should I file if I have rental and coaching income?',
    answer:
      'Coaching or tuition income counts as business/professional income, while rent counts as income from house property. File ITR-4 (Sugam) if you opt for presumptive taxation under Section 44AD/44ADA, your total income is up to ₹50 lakh, and you have income from only one house property. File ITR-3 if you maintain regular books of accounts, earn rent from multiple properties, have capital gains, or exceed presumptive limits.'
  },
  {
    question: 'How much does trademark registration cost in Jaipur?',
    answer:
      'With KarSeva, professional filing for Form TM-A starts at ₹1,999 per class plus official government fees (₹4,500 for individuals, MSME/Udyam holders, and startups; ₹9,000 for companies without Udyam). We run a conflict search first and handle objection responses as well.'
  },
  {
    question: 'How do I get a GST number for my online business or Jaipur shop?',
    answer:
      'GST registration is compulsory from day one for selling on Amazon, Flipkart, or Meesho regardless of turnover. For offline intra-state businesses, it is required above ₹40 lakh turnover for goods (₹20 lakh for services). Share PAN, Aadhaar, bank details, and business address proof — KarSeva files REG-01 for ₹1,499 with typical approval in 3 to 7 working days.'
  },
  {
    question: 'Where is KarSeva located near the GST office in Vidyadhar Nagar (Vidhyadhar Nagar), Jaipur?',
    answer:
      'Our walk-in office is at F51 Alankar Plaza, Central Spine, Vidyadhar Nagar, Jaipur, Rajasthan 302039, open Monday to Saturday from 10:00 to 19:00. We assist clients across Vidyadhar Nagar, VKIA, Sikar Road, Murlipura, Shastri Nagar, Vaishali Nagar, Mansarovar, and C-Scheme. Call +919783699635 for directions or document pickup.'
  },
  {
    question: 'How can I check my ITR refund status online?',
    answer:
      'Log in to the Income Tax e-Filing portal, go to e-File → Income Tax Returns → View Filed Returns, and check the status for your Assessment Year. Make sure your return is e-verified and your bank account is pre-validated. If your refund shows as failed or adjusted, our CA team can help raise a reissue or rectification request.'
  },
  {
    question: 'How do I register a partnership firm online (e-registration of firms)?',
    answer:
      'Draft and stamp your Partnership Deed covering profit sharing, capital, and partner duties, apply for the firm PAN card, and file Form A online with the state Registrar of Firms (ROF). KarSeva handles complete deed drafting, firm PAN, and online e-firm registration end to end.'
  },
  {
    question: 'Do you provide tax consultant services in Mansarovar, Jaipur?',
    answer:
      'Yes. We serve traders, coaching institutes, shops, and salaried taxpayers across Mansarovar (Sectors 1–9, New Sanganer Road, Shipra Path, VT Road) via WhatsApp (+919783699635) or in person at our F51 Alankar Plaza, Vidyadhar Nagar office.'
  }
];

const JAIPUR_AREAS = [
  'Vidyadhar Nagar',
  'VKIA & Sikar Road',
  'Murlipura',
  'Shastri Nagar',
  'Ambabari',
  'Vaishali Nagar',
  'Mansarovar',
  'Malviya Nagar',
  'C-Scheme',
  'Raja Park',
  'Jhotwara',
  'Sitapura Industrial Area'
];

export default function Home() {
  const [activePricing, setActivePricing] = useState<PricingCategory>('gst');
  const [activeCalculator, setActiveCalculator] = useState<string>('income-tax');
  const [openFaq, setOpenFaq] = useState<number>(0);

  // Callback form state (wired to WhatsApp so zero leads are lost)
  const [cbName, setCbName] = useState('');
  const [cbPhone, setCbPhone] = useState('');
  const [cbArea, setCbArea] = useState('Vidyadhar Nagar, Jaipur');
  const [cbService, setCbService] = useState('GST Registration (₹1,499)');
  const [cbError, setCbError] = useState('');
  const [cbSubmitted, setCbSubmitted] = useState(false);

  const handleWhatsAppRedirect = (planName?: string) => {
    const text = encodeURIComponent(
      planName
        ? `Hello KarSeva! I'm interested in "${planName}". Please share the fees, document list, and timeline.`
        : 'Hello KarSeva! I am looking for a CA in Jaipur for GST, ITR, or trademark registration. Please guide me.'
    );
    window.open(`https://wa.me/919783699635?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  const handleCallbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPhone = cbPhone.replace(/\D/g, '');
    if (cbName.trim().length < 2) {
      setCbError('Please enter your name.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setCbError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setCbError('');
    setCbSubmitted(true);

    const msg = encodeURIComponent(
      `Hello KarSeva Jaipur!\n\nName: ${cbName.trim()}\nPhone: ${cbPhone.trim()}\nArea: ${cbArea.trim() || 'Jaipur'}\nService: ${cbService}\n\nPlease call me back with details.`
    );
    window.open(`https://wa.me/919783699635?text=${msg}`, '_blank', 'noopener,noreferrer');
  };

  const currentPlans = PRICING_PLANS[activePricing];

  return (
    <main className="flex-grow bg-white">
      <SEO
        title="KarSeva | CA in Vidyadhar Nagar Jaipur – GST, ITR & Trademark"
        description="Vidyadhar Nagar, Jaipur CA firm for GST registration (₹1,499), online ITR filing (₹499), company & trademark registration. Walk-in or WhatsApp +919783699635."
        keywords="KarSeva, CA in Vidyadhar Nagar Jaipur, CA in Vidhyadhar Nagar, GST Registration Jaipur, GST office Vidyadhar Nagar Jaipur, Trademark Registration Jaipur, Online ITR Filing India, GST return filing Jaipur, company registration Jaipur, tax consultant near me"
        url="https://karseva.in/"
      />

      {/* 1. HERO SECTION — Authoritative Jaipur CA Advisory Split */}
      <section className="bg-white pt-8 pb-12 lg:pt-12 lg:pb-16 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Proposition Column */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-sm font-bold text-[#E86D24] tracking-tight">
                Vidyadhar Nagar, Jaipur · Direct CA Advisory
              </p>

              <h1 className="text-[clamp(2.2rem,4vw,3.5rem)] font-extrabold text-[#0F2537] leading-[1.1] tracking-tight">
                Online ITR Filing India &amp; GST Registration Jaipur
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Skip call centers and online delays. Meet our Chartered Accountant team at Alankar Plaza, Vidyadhar Nagar — or share documents on WhatsApp for GST registration, ITR filing, and trademark registration.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => handleWhatsAppRedirect('Jaipur CA Consultation')}
                  className="bg-[#E86D24] hover:bg-[#D45E18] text-white font-bold px-7 py-3.5 rounded-xl text-base inline-flex items-center justify-center gap-2 shadow-md shadow-orange-600/15 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Chat on WhatsApp</span>
                </button>
                <a
                  href="tel:+919783699635"
                  className="border border-slate-300 hover:border-[#0F2537] text-[#0F2537] font-bold px-6 py-3.5 rounded-xl text-base inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" />
                  <span>+919783699635</span>
                </a>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-600 font-medium">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#E86D24]" />
                  F51 Alankar Plaza, Central Spine
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#E86D24]" />
                  Mo-Sa 10:00-19:00
                </span>
              </div>
            </div>

            {/* Right Editorial Photography */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[280px] sm:min-h-[380px] rounded-3xl overflow-hidden bg-slate-100 border border-slate-200/80 shadow-lg shadow-slate-200/50">
                <img
                  src={heroOfficeImg}
                  alt="Senior Chartered Accountant consulting with a business owner at KarSeva office in Jaipur"
                  fetchPriority="high"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F2537]/85 via-[#0F2537]/40 to-transparent p-6 sm:p-8 text-white">
                  <p className="text-sm font-bold">In-person walk-ins welcome across Jaipur</p>
                  <p className="text-xs sm:text-sm text-slate-200 mt-0.5">
                    GST, Income Tax, Trademark &amp; Notice Replies handled under one roof.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width Flat-Fee Trust Strip */}
          <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-[#0F2537] tabular-nums">₹499</p>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">Salaried ITR filing with AIS/26AS check</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-[#0F2537] tabular-nums">₹1,499</p>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">New GST registration in 3–7 working days</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-[#0F2537] tabular-nums">₹1,999</p>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">Trademark TM-A filing (+ govt fees)</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-[#0F2537] tabular-nums">1-on-1</p>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">Direct CA access in Jaipur or online</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CORE SERVICES — Editorial Capabilities & Authentic Photography */}
      <section id="services" className="py-16 lg:py-20 bg-slate-50/70 border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-bold text-[#E86D24] mb-2">Jaipur CA &amp; Compliance Practice</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F2537] tracking-tight">
              Built for Jaipur businesses, traders &amp; growing founders
            </h2>
            <p className="text-slate-600 mt-3 text-base leading-relaxed">
              Clear pricing, real accountability, and local representation when tax officers send a query or notice.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Feature Block 1: GST & Retail/E-Commerce */}
            <div className="lg:col-span-6 bg-white rounded-3xl border border-slate-200/80 overflow-hidden flex flex-col">
              <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                <img
                  src={businessGstImg}
                  alt="Jaipur retail and e-commerce business owner reviewing GST compliance documents"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-6 sm:p-8 flex flex-col flex-grow justify-between">
                <div>
                  <p className="text-xs font-bold text-[#E86D24] mb-2">01 · GST &amp; Indirect Tax</p>
                  <h3 className="text-2xl font-extrabold text-[#0F2537] mb-3">
                    GST Registration, Returns &amp; Notice Replies
                  </h3>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-5">
                    Whether you run a shop in Vidyadhar Nagar, a factory in VKIA, or sell on Amazon, Flipkart &amp; Meesho, we file clean REG-01 applications, reconcile GSTR-2B credits monthly, and reply to ASMT-10/DRC notices promptly.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-slate-100">
                  <Link
                    to="/gst-registration-services-jaipur"
                    className="text-sm font-bold text-[#0F2537] hover:text-[#E86D24] inline-flex items-center gap-1.5 transition-colors"
                  >
                    GST Registration Jaipur <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/how-to-get-gst-number-for-online-business"
                    className="text-sm font-semibold text-slate-600 hover:text-[#E86D24] inline-flex items-center gap-1 transition-colors"
                  >
                    Online Seller Guide
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Feature Block 2: Trademark & Company Incorporation */}
            <div className="lg:col-span-6 bg-white rounded-3xl border border-slate-200/80 overflow-hidden flex flex-col">
              <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                <img
                  src={startupAdvisoryImg}
                  alt="Jaipur startup founders reviewing trademark and company registration documents"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="p-6 sm:p-8 flex flex-col flex-grow justify-between">
                <div>
                  <p className="text-xs font-bold text-[#E86D24] mb-2">02 · Trademark &amp; Incorporation</p>
                  <h3 className="text-2xl font-extrabold text-[#0F2537] mb-3">
                    Trademark Registration &amp; Company Setup in Jaipur
                  </h3>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-5">
                    Stop competitors from copying your brand name or logo. We run IP India trademark searches, file Form TM-A so you can use ™ quickly, and incorporate Private Limited companies, LLPs, and OPCs with complete MCA compliance.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-slate-100">
                  <Link
                    to="/trademark-registration-jaipur"
                    className="text-sm font-bold text-[#0F2537] hover:text-[#E86D24] inline-flex items-center gap-1.5 transition-colors"
                  >
                    Trademark Registration Jaipur <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/company-registration-jaipur"
                    className="text-sm font-semibold text-slate-600 hover:text-[#E86D24] inline-flex items-center gap-1 transition-colors"
                  >
                    Company Setup
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Horizontal Secondary Services Strip (No Card-Soup) */}
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs font-bold text-[#E86D24] mb-1.5">03 · Income Tax Filing &amp; Refunds</p>
                <h3 className="text-xl font-extrabold text-[#0F2537] mb-2">
                  ITR for Salaried, Rental, Coaching &amp; Capital Gains
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  Accurate filing of ITR-1, ITR-2, ITR-3, and ITR-4 with AIS/TIS verification, Old vs New regime optimization, and follow-up support if your refund is delayed or adjusted.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <Link to="/itr-filing-jaipur" className="font-bold text-[#0F2537] hover:text-[#E86D24] inline-flex items-center gap-1">
                  ITR Filing Jaipur <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/how-to-check-itr-refund-status-online" className="font-semibold text-slate-600 hover:text-[#E86D24]">
                  Check Refund Status
                </Link>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs font-bold text-[#E86D24] mb-1.5">04 · Local Office &amp; Notice Defense</p>
                <h3 className="text-xl font-extrabold text-[#0F2537] mb-2">
                  Face-to-Face CA Support in Vidyadhar Nagar
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  Need help with a defective return, GST cancellation revocation (REG-21), or tax audit? Meet our senior team directly at Alankar Plaza — serving businesses across Vidyadhar Nagar and all Jaipur industrial zones.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <Link to="/ca-in-vidyadhar-nagar-jaipur" className="font-bold text-[#0F2537] hover:text-[#E86D24] inline-flex items-center gap-1">
                  CA in Vidyadhar Nagar <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/gst-notice-reply-assistance-india" className="font-semibold text-slate-600 hover:text-[#E86D24]">
                  Notice Reply Help
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TRANSPARENT PRICING — Unified Interactive Category Switcher */}
      <section id="itr-filing" className="py-16 lg:py-20 bg-white border-b border-slate-100">
        <div id="gst-services" />
        <div id="company-registration" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-xl">
              <p className="text-sm font-bold text-[#E86D24] mb-2">Transparent Flat Fees</p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F2537] tracking-tight">
                Simple pricing before we start
              </h2>
              <p className="text-slate-600 mt-2 text-base">
                Compare exact professional fees up front. Government fees (where applicable) are shown clearly at actuals.
              </p>
            </div>

            {/* Interactive Segmented Control */}
            <div className="inline-flex items-center gap-1 p-1.5 bg-[#FFF8F3] border border-orange-200/70 rounded-xl self-start">
              <button
                type="button"
                onClick={() => setActivePricing('gst')}
                className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activePricing === 'gst'
                    ? 'bg-[#E86D24] text-white shadow-sm'
                    : 'text-slate-700 hover:text-[#0F2537]'
                }`}
              >
                GST Services
              </button>
              <button
                type="button"
                onClick={() => setActivePricing('itr')}
                className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activePricing === 'itr'
                    ? 'bg-[#E86D24] text-white shadow-sm'
                    : 'text-slate-700 hover:text-[#0F2537]'
                }`}
              >
                ITR Filing
              </button>
              <button
                type="button"
                onClick={() => setActivePricing('business')}
                className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activePricing === 'business'
                    ? 'bg-[#E86D24] text-white shadow-sm'
                    : 'text-slate-700 hover:text-[#0F2537]'
                }`}
              >
                Trademark &amp; Company
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {currentPlans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl p-7 flex flex-col justify-between transition-shadow ${
                  plan.featured
                    ? 'bg-[#FFF8F3] border-2 border-[#E86D24] shadow-md shadow-orange-500/10'
                    : 'bg-white border border-slate-200 hover:shadow-md'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="text-xl font-extrabold text-[#0F2537]">{plan.name}</h3>
                    {plan.featured && (
                      <span className="text-xs font-bold text-[#E86D24] whitespace-nowrap">Most chosen</span>
                    )}
                  </div>
                  <p className="text-sm text-slate-600 mb-6 min-h-[40px]">{plan.tagline}</p>

                  <div className="mb-6 pb-6 border-b border-slate-200/80">
                    <span className="text-3xl font-extrabold text-[#0F2537] tabular-nums">{plan.price}</span>
                    <span className="text-sm text-slate-500 ml-2">{plan.note}</span>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => handleWhatsAppRedirect(plan.whatsappService)}
                    className={`w-full font-bold py-3 px-4 rounded-xl text-sm transition-colors cursor-pointer ${
                      plan.featured
                        ? 'bg-[#E86D24] hover:bg-[#D45E18] text-white'
                        : 'bg-[#0F2537] hover:bg-[#1D3557] text-white'
                    }`}
                  >
                    {plan.ctaLabel}
                  </button>
                  {plan.link && (
                    <Link
                      to={plan.link}
                      className="block text-center text-xs font-semibold text-slate-600 hover:text-[#E86D24] transition-colors"
                    >
                      View documents &amp; details
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/pricing"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0F2537] hover:text-[#E86D24] transition-colors"
            >
              See complete pricing schedule &amp; custom plans <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS — Clean 4-Step Workflow */}
      <section className="py-14 bg-slate-50/60 border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-sm font-bold text-[#E86D24] mb-1.5">How Filing Works</p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2537] tracking-tight">
                From documents to acknowledgement in four steps
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              Complete everything over WhatsApp or walk in to our Vidyadhar Nagar desk for face-to-face review.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Call or Share Brief', desc: 'Message us on WhatsApp or call +919783699635 with your requirement.' },
              { step: '02', title: 'Send Documents', desc: 'Share PAN, Aadhaar, Form 16, or rent agreement safely via WhatsApp or in person.' },
              { step: '03', title: 'CA Review & Draft', desc: 'Our Chartered Accountant checks deductions, HSN codes, and sends a draft for approval.' },
              { step: '04', title: 'Filing & Receipt', desc: 'We submit on the portal and share your ARN, TM-A receipt, or ITR-V acknowledgement.' }
            ].map((item) => (
              <div key={item.step} className="pt-5 border-t border-slate-300">
                <span className="text-xs font-extrabold text-[#E86D24] tabular-nums">{item.step}</span>
                <h3 className="text-lg font-extrabold text-[#0F2537] mt-1.5 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE GST LEAD HUB (User's Favorite "Let's get you started" Theme) */}
      <section className="py-12 md:py-16 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <GSTLeadHub />
        </div>
      </section>

      {/* 6. FREE FINANCIAL & TAX CALCULATION TOOLS (Warm Peach/Orange Theme) */}
      <section id="tax-tools" className="py-12 md:py-16 bg-slate-50/70 border-b border-orange-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] bg-[#FFF8F3] border border-orange-200/60 shadow-lg shadow-orange-950/5 px-6 py-10 sm:px-12 sm:py-12 text-center mb-8">
            <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
              <svg
                className="w-full h-full object-cover min-w-[800px]"
                viewBox="0 0 1200 400"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="none"
              >
                {Array.from({ length: 14 }).map((_, i) => {
                  const startY = 160 + i * 14;
                  const midY1 = 240 + i * 12 - (i % 2 === 0 ? 24 : -16);
                  const midY2 = 120 + i * 10;
                  const endY = 20 + i * 20;
                  return (
                    <path
                      key={i}
                      d={`M -50 ${startY} C 300 ${midY1}, 750 ${midY2}, 1250 ${endY}`}
                      stroke="#E86D24"
                      strokeWidth="0.85"
                      strokeOpacity={0.14 + (i % 5) * 0.04}
                      fill="none"
                    />
                  );
                })}
              </svg>
            </div>

            <div className="relative z-10 max-w-3xl mx-auto">
              <p className="text-[#E86D24] font-bold text-sm sm:text-base tracking-tight mb-2">
                Updated for FY 2025-26 &amp; AY 2026-27
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
                Free Financial &amp; Tax Calculation Tools
              </h2>
              <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
                Accurate Indian Income Tax, HRA Exemption, GST, Capital Gains, and SIP Wealth calculators designed by Chartered Accountants.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mb-8">
            <button
              type="button"
              onClick={() => setActiveCalculator('income-tax')}
              className={`text-left p-4 rounded-2xl border-2 transition-all group flex flex-col justify-between cursor-pointer ${
                activeCalculator === 'income-tax'
                  ? 'border-[#E86D24] bg-[#FFF8F3] shadow-md shadow-orange-500/10 ring-2 ring-[#E86D24]/20'
                  : 'border-slate-200/80 bg-white hover:border-orange-200 hover:bg-orange-50/30'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                    activeCalculator === 'income-tax'
                      ? 'bg-[#E86D24] text-white shadow-sm shadow-orange-500/20'
                      : 'bg-orange-100 text-[#E86D24]'
                  }`}
                >
                  <Calculator className="w-5 h-5" />
                </div>
              </div>
              <div>
                <h3
                  className={`font-bold text-sm sm:text-base mb-1 ${
                    activeCalculator === 'income-tax' ? 'text-[#E86D24]' : 'text-slate-900 group-hover:text-[#E86D24]'
                  }`}
                >
                  Income Tax (2026)
                </h3>
                <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">
                  New vs Old Regime comparison with ₹12.75L tax-free limit.
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setActiveCalculator('hra')}
              className={`text-left p-4 rounded-2xl border-2 transition-all group flex flex-col justify-between cursor-pointer ${
                activeCalculator === 'hra'
                  ? 'border-[#E86D24] bg-[#FFF8F3] shadow-md shadow-orange-500/10 ring-2 ring-[#E86D24]/20'
                  : 'border-slate-200/80 bg-white hover:border-orange-200 hover:bg-orange-50/30'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                    activeCalculator === 'hra'
                      ? 'bg-[#E86D24] text-white shadow-sm shadow-orange-500/20'
                      : 'bg-orange-100 text-[#E86D24]'
                  }`}
                >
                  <HomeIcon className="w-5 h-5" />
                </div>
              </div>
              <div>
                <h3
                  className={`font-bold text-sm sm:text-base mb-1 ${
                    activeCalculator === 'hra' ? 'text-[#E86D24]' : 'text-slate-900 group-hover:text-[#E86D24]'
                  }`}
                >
                  HRA Exemption
                </h3>
                <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">
                  Section 10(13A) 3-rule formula for Metro &amp; Non-Metro cities.
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setActiveCalculator('gst')}
              className={`text-left p-4 rounded-2xl border-2 transition-all group flex flex-col justify-between cursor-pointer ${
                activeCalculator === 'gst'
                  ? 'border-[#E86D24] bg-[#FFF8F3] shadow-md shadow-orange-500/10 ring-2 ring-[#E86D24]/20'
                  : 'border-slate-200/80 bg-white hover:border-orange-200 hover:bg-orange-50/30'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                    activeCalculator === 'gst'
                      ? 'bg-[#E86D24] text-white shadow-sm shadow-orange-500/20'
                      : 'bg-orange-100 text-[#E86D24]'
                  }`}
                >
                  <Percent className="w-5 h-5" />
                </div>
              </div>
              <div>
                <h3
                  className={`font-bold text-sm sm:text-base mb-1 ${
                    activeCalculator === 'gst' ? 'text-[#E86D24]' : 'text-slate-900 group-hover:text-[#E86D24]'
                  }`}
                >
                  GST Calculator
                </h3>
                <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">
                  Calculate GST Inclusive &amp; Exclusive with CGST/SGST/IGST.
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setActiveCalculator('sip')}
              className={`text-left p-4 rounded-2xl border-2 transition-all group flex flex-col justify-between cursor-pointer ${
                activeCalculator === 'sip'
                  ? 'border-[#E86D24] bg-[#FFF8F3] shadow-md shadow-orange-500/10 ring-2 ring-[#E86D24]/20'
                  : 'border-slate-200/80 bg-white hover:border-orange-200 hover:bg-orange-50/30'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                    activeCalculator === 'sip'
                      ? 'bg-[#E86D24] text-white shadow-sm shadow-orange-500/20'
                      : 'bg-orange-100 text-[#E86D24]'
                  }`}
                >
                  <TrendingUp className="w-5 h-5" />
                </div>
              </div>
              <div>
                <h3
                  className={`font-bold text-sm sm:text-base mb-1 ${
                    activeCalculator === 'sip' ? 'text-[#E86D24]' : 'text-slate-900 group-hover:text-[#E86D24]'
                  }`}
                >
                  SIP &amp; Wealth
                </h3>
                <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">
                  Compound growth calculator with annual Step-up SIP.
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setActiveCalculator('capital-gains')}
              className={`text-left p-4 rounded-2xl border-2 transition-all group flex flex-col justify-between col-span-2 sm:col-span-1 cursor-pointer ${
                activeCalculator === 'capital-gains'
                  ? 'border-[#E86D24] bg-[#FFF8F3] shadow-md shadow-orange-500/10 ring-2 ring-[#E86D24]/20'
                  : 'border-slate-200/80 bg-white hover:border-orange-200 hover:bg-orange-50/30'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                    activeCalculator === 'capital-gains'
                      ? 'bg-[#E86D24] text-white shadow-sm shadow-orange-500/20'
                      : 'bg-orange-100 text-[#E86D24]'
                  }`}
                >
                  <PieChart className="w-5 h-5" />
                </div>
              </div>
              <div>
                <h3
                  className={`font-bold text-sm sm:text-base mb-1 ${
                    activeCalculator === 'capital-gains' ? 'text-[#E86D24]' : 'text-slate-900 group-hover:text-[#E86D24]'
                  }`}
                >
                  Capital Gains
                </h3>
                <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">
                  12.5% LTCG &amp; 20% STCG post-Budget 2024/2025/2026.
                </p>
              </div>
            </button>
          </div>

          <div className="mt-4">
            {activeCalculator === 'income-tax' && <IncomeTaxCalculator />}
            {activeCalculator === 'hra' && <HRACalculator />}
            {activeCalculator === 'gst' && <GSTCalculator />}
            {activeCalculator === 'sip' && <SIPCalculator />}
            {activeCalculator === 'capital-gains' && <CapitalGainsCalculator />}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-sm font-semibold text-slate-600">
            <span className="text-slate-500">Direct calculator pages:</span>
            <Link to="/income-tax-calculator" className="text-[#1D3557] hover:text-[#E86D24] underline">Income Tax Calculator</Link>
            <Link to="/gst-calculator" className="text-[#1D3557] hover:text-[#E86D24] underline">GST Calculator</Link>
            <Link to="/hra-calculator" className="text-[#1D3557] hover:text-[#E86D24] underline">HRA Calculator</Link>
            <Link to="/sip-calculator" className="text-[#1D3557] hover:text-[#E86D24] underline">SIP Calculator</Link>
            <Link to="/capital-gains-calculator" className="text-[#1D3557] hover:text-[#E86D24] underline">Capital Gains Calculator</Link>
          </div>
        </div>
      </section>

      {/* 7. POPULAR JAIPUR GUIDES — Captures High-Intent Search Console Traffic */}
      <section className="py-16 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-sm font-bold text-[#E86D24] mb-1.5">Jaipur Guides &amp; Resources</p>
              <h2 className="text-3xl font-extrabold text-[#0F2537] tracking-tight">
                Answers for Jaipur business owners &amp; taxpayers
              </h2>
            </div>
            <Link
              to="/notifications"
              className="text-sm font-bold text-[#0F2537] hover:text-[#E86D24] inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              Latest Income Tax Notifications <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8">
            {JAIPUR_GUIDES.map((guide) => (
              <Link
                key={guide.to}
                to={guide.to}
                className="group block pt-5 border-t border-slate-200 hover:border-[#E86D24] transition-colors"
              >
                <p className="text-xs font-semibold text-slate-500 mb-2">{guide.kicker}</p>
                <h3 className="text-lg font-extrabold text-[#0F2537] group-hover:text-[#E86D24] transition-colors leading-snug mb-2">
                  {guide.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-3">{guide.summary}</p>
                <span className="text-xs font-bold text-[#E86D24] inline-flex items-center gap-1">
                  Read guide <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ SECTION — Directly Mirrors Top Search Queries */}
      <section className="py-16 bg-slate-50/70 border-b border-slate-200/70">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-sm font-bold text-[#E86D24] mb-1.5">Frequently Asked Questions</p>
            <h2 className="text-3xl font-extrabold text-[#0F2537] tracking-tight">
              Clear answers before you file
            </h2>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-200">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left px-6 py-5 cursor-pointer hover:bg-slate-50/80 transition-colors"
                    aria-expanded={isOpen}
                  >
                    <h3 className="text-base sm:text-lg font-bold text-[#0F2537]">{faq.question}</h3>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-[#E86D24] shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. JAIPUR OFFICE, MAP & WORKING CALLBACK FORM */}
      <section id="contact-us" className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Exact NAP & Service Coverage */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-sm font-bold text-[#E86D24] mb-1.5">Visit or Call Our Jaipur Office</p>
                <h2 className="text-3xl font-extrabold text-[#0F2537] tracking-tight">
                  Talk directly with KarSeva
                </h2>
                <p className="text-slate-600 text-sm sm:text-base mt-2 leading-relaxed">
                  Walk in to our Vidyadhar Nagar office for document verification or send a callback request and our team will reach out during office hours.
                </p>
              </div>

              <div className="space-y-4 pt-2 border-t border-slate-200 text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#E86D24] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-[#0F2537]">KarSeva</p>
                    <p className="mt-0.5 leading-relaxed">
                      F51 Alankar Plaza, Central Spine, Vidyadhar Nagar, Jaipur, Rajasthan 302039, IN
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#E86D24] shrink-0" />
                  <a href="tel:+919783699635" className="font-bold text-[#0F2537] hover:text-[#E86D24] underline">
                    +919783699635
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#E86D24] shrink-0" />
                  <a href="mailto:Karsevaa2026@gmail.com" className="font-medium text-slate-700 hover:text-[#E86D24]">
                    Karsevaa2026@gmail.com
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-[#E86D24] shrink-0" />
                  <span className="tabular-nums">Mo-Sa 10:00-19:00</span>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200">
                <p className="text-xs font-bold text-slate-500 mb-2.5">Jaipur areas served in-person &amp; doorstep pickup</p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {JAIPUR_AREAS.join(' · ')}
                </p>
              </div>

              <a
                href="https://maps.google.com/?q=F51+Alankar+Plaza+Central+Spine+Vidyadhar+Nagar+Jaipur+Rajasthan+302039"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#0F2537] hover:bg-[#1D3557] text-white px-6 py-3 rounded-xl font-bold text-sm transition-colors"
              >
                Open in Google Maps <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            {/* Right: Working Callback Form + Clean Map */}
            <div className="lg:col-span-7 space-y-6">
              <div className="bg-[#FFF8F3] rounded-2xl border border-orange-200/70 p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-[#E86D24] text-white flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-[#0F2537]">Request a CA Callback</h3>
                    <p className="text-xs sm:text-sm text-slate-600">
                      Sends your inquiry directly to our Jaipur WhatsApp desk for a fast response.
                    </p>
                  </div>
                </div>

                {cbSubmitted ? (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 space-y-3">
                    <div className="flex items-center gap-2 text-emerald-800 font-bold">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                      <span>Inquiry prepared for WhatsApp</span>
                    </div>
                    <p className="text-sm text-emerald-900/80">
                      Thank you, {cbName}. If WhatsApp did not open automatically, call us directly on{' '}
                      <a href="tel:+919783699635" className="font-bold underline">+919783699635</a>.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setCbSubmitted(false);
                        setCbName('');
                        setCbPhone('');
                      }}
                      className="text-sm font-bold text-[#E86D24] hover:underline cursor-pointer"
                    >
                      Send another inquiry
                    </button>
                  </div>
                ) : (
                  <form className="space-y-4" onSubmit={handleCallbackSubmit} noValidate>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="cb-name" className="block text-xs font-bold text-slate-700 mb-1">
                          Full Name
                        </label>
                        <input
                          id="cb-name"
                          type="text"
                          value={cbName}
                          onChange={(e) => setCbName(e.target.value)}
                          placeholder="e.g. Rajesh Agarwal"
                          className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#E86D24] focus:ring-1 focus:ring-[#E86D24]"
                        />
                      </div>
                      <div>
                        <label htmlFor="cb-phone" className="block text-xs font-bold text-slate-700 mb-1">
                          Mobile / WhatsApp Number
                        </label>
                        <input
                          id="cb-phone"
                          type="tel"
                          value={cbPhone}
                          onChange={(e) => setCbPhone(e.target.value)}
                          placeholder="10-digit mobile number"
                          className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#E86D24] focus:ring-1 focus:ring-[#E86D24]"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="cb-service" className="block text-xs font-bold text-slate-700 mb-1">
                          Service Needed
                        </label>
                        <select
                          id="cb-service"
                          value={cbService}
                          onChange={(e) => setCbService(e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#E86D24] focus:ring-1 focus:ring-[#E86D24]"
                        >
                          <option>GST Registration (₹1,499)</option>
                          <option>Trademark Registration (₹1,999 + Govt fees)</option>
                          <option>Salaried ITR Filing (₹499)</option>
                          <option>Business / Rental / Coaching ITR (₹2,499)</option>
                          <option>Monthly GST Return Filing (₹7,999/yr)</option>
                          <option>GST or Income Tax Notice Reply</option>
                          <option>Private Limited / LLP Registration</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="cb-area" className="block text-xs font-bold text-slate-700 mb-1">
                          City / Jaipur Locality
                        </label>
                        <input
                          id="cb-area"
                          type="text"
                          value={cbArea}
                          onChange={(e) => setCbArea(e.target.value)}
                          placeholder="e.g. Vidyadhar Nagar, Jaipur"
                          className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#E86D24] focus:ring-1 focus:ring-[#E86D24]"
                        />
                      </div>
                    </div>

                    {cbError && (
                      <p className="text-xs font-semibold text-red-700" role="alert">
                        {cbError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full sm:w-auto bg-[#E86D24] hover:bg-[#D45E18] text-white font-bold px-7 py-3 rounded-xl text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send Callback Request on WhatsApp</span>
                    </button>
                  </form>
                )}
              </div>

              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                <iframe
                  title="KarSeva Office Location — F51 Alankar Plaza, Vidyadhar Nagar, Jaipur"
                  src="https://maps.google.com/maps?q=F51%20Alankar%20Plaza%20Vidyadhar%20Nagar%20Jaipur%20Rajasthan%20302039&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-[300px] border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
