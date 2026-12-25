import React, { useEffect, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Phone, Menu, X, MapPin, Mail, Clock, MessageCircle } from 'lucide-react';
import Home from './pages/Home';

const AboutUs = lazy(() => import('./pages/AboutUs'));
const Journey = lazy(() => import('./pages/Journey'));
const Terms = lazy(() => import('./pages/Terms'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Refund = lazy(() => import('./pages/Refund'));
const Disclaimer = lazy(() => import('./pages/Disclaimer'));
const SEOLandingPage = lazy(() => import('./pages/SEOLandingPage'));
const BlogListing = lazy(() => import('./pages/BlogListing'));
const BlogDetail = lazy(() => import('./pages/BlogDetail'));
const NotificationsList = lazy(() => import('./pages/NotificationsList'));
const NotificationDetail = lazy(() => import('./pages/NotificationDetail'));
const Pricing = lazy(() => import('./pages/Pricing'));
const CalculatorPage = lazy(() => import('./pages/CalculatorPage'));

import KarSevaLogo from './components/KarSevaLogo';

function Layout({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const handleHomeClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/');
      setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 100);
    }
  };

  const handleWhatsAppRedirect = (serviceName?: unknown) => {
    let text = "Hello KarSeva! I'm interested in your tax, GST, and trademark services in Jaipur. Please share the details to get started.";
    if (typeof serviceName === 'string' && serviceName) {
      text = `Hello KarSeva! I want to inquire about "${serviceName}". Please share the fees and required documents.`;
    }
    window.open(`https://wa.me/919783699635?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const go = () => {
      const el = document.getElementById(id);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 76;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    };
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(go, 120);
    } else {
      go();
    }
  };

  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans text-slate-900">
      {/* Clean 3-Zone Top Navigation Bar */}
      <header className="bg-white/95 backdrop-blur-md border-b border-slate-200/80 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-8 h-[68px]">
            {/* Zone 1: Brand Wordmark */}
            <Link to="/" onClick={handleHomeClick} className="flex-shrink-0 whitespace-nowrap" aria-label="KarSeva Home">
              <KarSevaLogo size={38} showText={true} variant="dark" />
            </Link>

            {/* Zone 2: 5 concise single-line links */}
            <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-600" aria-label="Main Navigation">
              <button
                type="button"
                onClick={() => scrollToSection('services')}
                className="hover:text-[#0F2537] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Services
              </button>
              <Link
                to="/pricing"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-[#0F2537] transition-colors whitespace-nowrap shrink-0"
              >
                Pricing
              </Link>
              <button
                type="button"
                onClick={() => scrollToSection('tax-tools')}
                className="hover:text-[#0F2537] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Tax Tools
              </button>
              <Link
                to="/notifications"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-[#0F2537] transition-colors whitespace-nowrap shrink-0"
              >
                Notifications
              </Link>
              <Link
                to="/blog"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-[#0F2537] transition-colors whitespace-nowrap shrink-0"
              >
                Blog
              </Link>
            </nav>

            {/* Zone 3: Single Primary Action */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => handleWhatsAppRedirect()}
                className="hidden md:inline-flex items-center justify-center bg-[#E86D24] hover:bg-[#D45E18] text-white px-5 py-2.5 rounded-xl font-bold text-sm transition-colors shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
              >
                Consult a CA
              </button>
              <button
                type="button"
                className="md:hidden p-2 -mr-2 text-[#0F2537] hover:bg-slate-100 rounded-lg transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-200 shadow-lg">
            <nav className="px-4 py-4 space-y-1 flex flex-col" aria-label="Mobile Navigation">
              <a
                href="/"
                onClick={handleHomeClick}
                className="text-slate-800 hover:bg-slate-50 px-3 py-3 rounded-lg font-semibold text-sm"
              >
                Home
              </a>
              <button
                type="button"
                onClick={() => scrollToSection('services')}
                className="text-left text-slate-800 hover:bg-slate-50 px-3 py-3 rounded-lg font-semibold text-sm"
              >
                Services
              </button>
              <Link
                to="/pricing"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-slate-800 hover:bg-slate-50 px-3 py-3 rounded-lg font-semibold text-sm"
              >
                Pricing
              </Link>
              <button
                type="button"
                onClick={() => scrollToSection('tax-tools')}
                className="text-left text-slate-800 hover:bg-slate-50 px-3 py-3 rounded-lg font-semibold text-sm"
              >
                Tax Tools
              </button>
              <Link
                to="/notifications"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-slate-800 hover:bg-slate-50 px-3 py-3 rounded-lg font-semibold text-sm"
              >
                Notifications
              </Link>
              <Link
                to="/blog"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-slate-800 hover:bg-slate-50 px-3 py-3 rounded-lg font-semibold text-sm"
              >
                Blog
              </Link>
              <div className="pt-3 mt-2 border-t border-slate-100 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => handleWhatsAppRedirect()}
                  className="w-full text-center bg-[#E86D24] hover:bg-[#D45E18] text-white px-4 py-3 rounded-xl font-bold text-sm"
                >
                  Consult a CA on WhatsApp
                </button>
                <a
                  href="tel:+919783699635"
                  className="w-full text-center border border-slate-200 text-[#0F2537] px-4 py-3 rounded-xl font-bold text-sm"
                >
                  Call +919783699635
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>

      {children}

      {/* Authoritative Footer with Exact NAP & Local SEO Directory */}
      <footer className="bg-[#0F2537] py-14 mt-auto text-slate-200 text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 pb-10 border-b border-white/10">
            {/* Column 1: Exact NAP & Office Identity */}
            <div className="lg:col-span-2 space-y-5">
              <KarSevaLogo size={54} showText={true} variant="light" />
              <p className="text-slate-300 text-sm leading-relaxed max-w-md">
                Chartered Accountant &amp; tax compliance practice in Vidyadhar Nagar, Jaipur. Direct support for GST registration, online ITR filing, trademark filing, company incorporation, and tax notice replies across Jaipur and India.
              </p>
              <div className="space-y-2.5 text-sm text-slate-200">
                <p className="font-bold text-white">KarSeva</p>
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#E8891A] shrink-0 mt-1" />
                  <span>F51 Alankar Plaza, Central Spine, Vidyadhar Nagar, Jaipur, Rajasthan 302039, IN</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#E8891A] shrink-0" />
                  <a href="tel:+919783699635" className="hover:text-[#FFB400] transition-colors font-semibold">
                    +919783699635
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#E8891A] shrink-0" />
                  <a href="mailto:Karsevaa2026@gmail.com" className="hover:text-[#FFB400] transition-colors">
                    Karsevaa2026@gmail.com
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#E8891A] shrink-0" />
                  <span className="tabular-nums">Mo-Sa 10:00-19:00</span>
                </p>
              </div>
            </div>

            {/* Column 2: Company & Legal */}
            <div>
              <h3 className="text-white font-bold mb-4 text-sm tracking-tight pb-2 border-b border-white/10">
                Firm &amp; Policies
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li><Link to="/about-us" className="text-slate-300 hover:text-white transition-colors">About KarSeva</Link></li>
                <li><Link to="/pricing" className="text-slate-300 hover:text-white transition-colors">Pricing &amp; Plans</Link></li>
                <li><Link to="/notifications" className="text-slate-300 hover:text-white transition-colors">Income Tax Notifications</Link></li>
                <li><Link to="/blog" className="text-slate-300 hover:text-white transition-colors">Tax &amp; GST Blog</Link></li>
                <li><Link to="/our-journey" className="text-slate-300 hover:text-white transition-colors">Our Journey</Link></li>
                <li><Link to="/terms-conditions" className="text-slate-300 hover:text-white transition-colors">Terms &amp; Conditions</Link></li>
                <li><Link to="/privacy-policy" className="text-slate-300 hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link to="/refund-policy" className="text-slate-300 hover:text-white transition-colors">Refund Policy</Link></li>
                <li><Link to="/disclaimer" className="text-slate-300 hover:text-white transition-colors">Disclaimer</Link></li>
              </ul>
            </div>

            {/* Column 3: Jaipur GST & Trademark */}
            <div>
              <h3 className="text-white font-bold mb-4 text-sm tracking-tight pb-2 border-b border-white/10">
                Jaipur GST &amp; Trademark
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li><Link to="/gst-registration-services-jaipur" className="text-slate-300 hover:text-white transition-colors">GST Registration Jaipur</Link></li>
                <li><Link to="/gst-registration-vidyadhar-nagar-jaipur" className="text-slate-300 hover:text-white transition-colors">GST Vidyadhar Nagar</Link></li>
                <li><Link to="/gst-consultant-near-me-jaipur" className="text-slate-300 hover:text-white transition-colors">GST Consultant Jaipur</Link></li>
                <li><Link to="/trademark-registration-jaipur" className="text-slate-300 hover:text-white transition-colors">Trademark Registration Jaipur</Link></li>
                <li><Link to="/gst-return-filing-jaipur" className="text-slate-300 hover:text-white transition-colors">Monthly GST Returns</Link></li>
                <li><Link to="/gst-notice-reply-assistance-india" className="text-slate-300 hover:text-white transition-colors">GST Notice Reply</Link></li>
                <li><Link to="/gst-cancellation-and-revocation-consultant" className="text-slate-300 hover:text-white transition-colors">Restore Cancelled GSTIN</Link></li>
                <li><Link to="/gst-lut-filing-for-exporters-india" className="text-slate-300 hover:text-white transition-colors">GST LUT Export Filing</Link></li>
              </ul>
            </div>

            {/* Column 4: ITR & Business Setup */}
            <div>
              <h3 className="text-white font-bold mb-4 text-sm tracking-tight pb-2 border-b border-white/10">
                ITR &amp; Company Setup
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li><Link to="/ca-in-vidyadhar-nagar-jaipur" className="text-slate-300 hover:text-white transition-colors">CA in Vidyadhar Nagar</Link></li>
                <li><Link to="/itr-filing-jaipur" className="text-slate-300 hover:text-white transition-colors">ITR Filing Jaipur</Link></li>
                <li><Link to="/income-tax-filing-for-salaried-employees-online-india" className="text-slate-300 hover:text-white transition-colors">ITR for Salaried Staff</Link></li>
                <li><Link to="/itr-filing-for-freelancers-india" className="text-slate-300 hover:text-white transition-colors">ITR for Freelancers</Link></li>
                <li><Link to="/company-registration-jaipur" className="text-slate-300 hover:text-white transition-colors">Company Registration Jaipur</Link></li>
                <li><Link to="/private-limited-company-registration-online-india" className="text-slate-300 hover:text-white transition-colors">Private Limited Online</Link></li>
                <li><Link to="/llp-registration-online-india" className="text-slate-300 hover:text-white transition-colors">LLP Incorporation</Link></li>
                <li><Link to="/how-to-check-itr-refund-status-online" className="text-slate-300 hover:text-white transition-colors">Check ITR Refund Status</Link></li>
              </ul>
            </div>
          </div>

          {/* Local & Pan-India Service Directory */}
          <div className="pt-8 pb-6 border-b border-white/10">
            <h4 className="text-xs font-bold tracking-wide text-[#E8891A] mb-4">
              All Tax Services &amp; CA Practice Areas (Jaipur &amp; Pan-India)
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-2 text-xs text-slate-300">
              <Link to="/income-tax-calculator" className="hover:text-white hover:underline transition-colors font-semibold text-[#FFB400]">Income Tax Calculator</Link>
              <Link to="/gst-calculator" className="hover:text-white hover:underline transition-colors font-semibold text-[#FFB400]">GST Calculator</Link>
              <Link to="/hra-calculator" className="hover:text-white hover:underline transition-colors font-semibold text-[#FFB400]">HRA Calculator</Link>
              <Link to="/sip-calculator" className="hover:text-white hover:underline transition-colors font-semibold text-[#FFB400]">SIP Calculator</Link>
              <Link to="/capital-gains-calculator" className="hover:text-white hover:underline transition-colors font-semibold text-[#FFB400]">Capital Gains Calculator</Link>
              <Link to="/best-ca-near-vidyadhar-nagar-jaipur" className="hover:text-white hover:underline transition-colors">Best CA Vidyadhar Nagar</Link>
              <Link to="/tax-consultant-in-mansarovar-jaipur" className="hover:text-white hover:underline transition-colors">Tax Consultant Mansarovar</Link>
              <Link to="/income-tax-consultant-vidyadhar-nagar-jaipur" className="hover:text-white hover:underline transition-colors">Tax Consultant Jaipur</Link>
              <Link to="/tax-consultant-vidyadhar-nagar-jaipur" className="hover:text-white hover:underline transition-colors">Tax Advisor VDN</Link>
              <Link to="/how-to-get-gst-number-for-online-business" className="hover:text-white hover:underline transition-colors">GST for Online Business</Link>
              <Link to="/gst-registration-ecommerce-sellers-india" className="hover:text-white hover:underline transition-colors">GST for E-Commerce</Link>
              <Link to="/best-online-ca-service-itr-filing-india" className="hover:text-white hover:underline transition-colors">Best Online CA India</Link>
              <Link to="/best-site-to-file-itr-online-india" className="hover:text-white hover:underline transition-colors">File ITR Online India</Link>
              <Link to="/online-ca-services-startups-india" className="hover:text-white hover:underline transition-colors">CA for Startups India</Link>
              <Link to="/company-registration-one-person-company-india" className="hover:text-white hover:underline transition-colors">OPC Registration</Link>
              <Link to="/itr-filing-for-nri-india" className="hover:text-white hover:underline transition-colors">NRI Tax Return Filing</Link>
              <Link to="/proprietorship-to-private-limited-conversion-india" className="hover:text-white hover:underline transition-colors">Proprietorship to Pvt Ltd</Link>
              <Link to="/how-to-file-itr-without-ca-india" className="hover:text-white hover:underline transition-colors">How to File ITR Online</Link>
              <Link to="/gst-registration-documents-required-india" className="hover:text-white hover:underline transition-colors">GST Documents Required</Link>
              <Link to="/itr-filing-last-date-extension-india" className="hover:text-white hover:underline transition-colors">ITR Due Date Updates</Link>
              <Link to="/gst-late-fee-calculator-india" className="hover:text-white hover:underline transition-colors">GST Late Fee Guide</Link>
              <Link to="/company-registration-process-step-by-step-india" className="hover:text-white hover:underline transition-colors">Company Setup Steps</Link>
              <Link to="/msme-registration-benefits-india" className="hover:text-white hover:underline transition-colors">MSME / Udyam Benefits</Link>
              <Link to="/income-tax-notice-reply-help-india" className="hover:text-white hover:underline transition-colors">Income Tax Notice Reply</Link>
              <Link to="/gst-composition-scheme-registration-india" className="hover:text-white hover:underline transition-colors">GST Composition Scheme</Link>
              <Link to="/import-export-code-registration-online-india" className="hover:text-white hover:underline transition-colors">IEC Code Registration</Link>
              <Link to="/fssai-license-registration-for-small-business" className="hover:text-white hover:underline transition-colors">FSSAI License Apply</Link>
              <Link to="/startup-india-registration-benefits" className="hover:text-white hover:underline transition-colors">Startup India DPIIT</Link>
              <Link to="/12a-80g-registration-for-ngo-india" className="hover:text-white hover:underline transition-colors">12A &amp; 80G for NGO</Link>
              <Link to="/partnership-firm-registration-online-india" className="hover:text-white hover:underline transition-colors">Partnership Registration</Link>
              <Link to="/digital-signature-certificate-for-gst-filing" className="hover:text-white hover:underline transition-colors">Class 3 DSC Online</Link>
              <Link to="/professional-tax-registration-india" className="hover:text-white hover:underline transition-colors">Professional Tax (PT)</Link>
              <Link to="/affordable-gst-registration-consultant-india" className="hover:text-white hover:underline transition-colors">Affordable GST Advisor</Link>
              <Link to="/cheapest-company-registration-online-india" className="hover:text-white hover:underline transition-colors">Low Cost Company Setup</Link>
              <Link to="/ca-vs-online-tax-filing-platform-india" className="hover:text-white hover:underline transition-colors">CA vs DIY Tax Filing</Link>
              <Link to="/blog/how-to-file-itr-online-step-by-step-guide" className="hover:text-white hover:underline transition-colors">ITR E-Filing Guide</Link>
              <Link to="/blog/tax-saving-deductions-beyond-80c-india" className="hover:text-white hover:underline transition-colors">Tax Deductions 80C</Link>
              <Link to="/blog/how-to-file-itr-for-crypto-income-india" className="hover:text-white hover:underline transition-colors">Crypto Tax in India</Link>
              <Link to="/blog/how-to-file-itr-for-stock-market-income" className="hover:text-white hover:underline transition-colors">Stock Market Tax Return</Link>
              <Link to="/blog/itr-filing-for-fo-trading-losses" className="hover:text-white hover:underline transition-colors">F&amp;O Trading Losses ITR</Link>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <p>© 2026 KarSeva. All rights reserved. F51 Alankar Plaza, Central Spine, Vidyadhar Nagar, Jaipur, Rajasthan 302039, IN.</p>
            <p>Chartered Accountant &amp; Legal Compliance Advisory.</p>
          </div>
        </div>
      </footer>

      {/* Compact Mobile-Safe Floating Call & WhatsApp Actions */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 flex flex-col gap-2.5 z-40">
        <a
          href="tel:+919783699635"
          className="bg-[#0F2537] hover:bg-[#1D3557] text-white w-11 h-11 sm:w-12 sm:h-12 rounded-full shadow-lg flex items-center justify-center transition-transform hover:scale-105"
          aria-label="Call KarSeva Jaipur"
        >
          <Phone className="w-5 h-5" />
        </a>
        <button
          type="button"
          onClick={() => handleWhatsAppRedirect()}
          className="bg-emerald-600 hover:bg-emerald-700 text-white w-11 h-11 sm:w-12 sm:h-12 rounded-full shadow-lg flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
          aria-label="Chat on WhatsApp with KarSeva"
        >
          <MessageCircle className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <Layout>
          <Suspense
            fallback={
              <div className="flex-grow flex flex-col items-center justify-center py-24 min-h-[60vh] bg-white">
                <div className="animate-spin rounded-full h-9 w-9 border-t-2 border-b-2 border-[#E86D24] mb-3"></div>
                <p className="text-slate-500 text-sm font-medium">Loading...</p>
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/about-us" element={<AboutUs />} />
              <Route path="/our-journey" element={<Journey />} />
              <Route path="/terms-conditions" element={<Terms />} />
              <Route path="/privacy-policy" element={<Privacy />} />
              <Route path="/refund-policy" element={<Refund />} />
              <Route path="/disclaimer" element={<Disclaimer />} />
              <Route path="/blog" element={<BlogListing />} />
              <Route path="/blog/:slug" element={<BlogDetail />} />
              <Route path="/income-tax-calculator" element={<CalculatorPage slug="income-tax-calculator" />} />
              <Route path="/gst-calculator" element={<CalculatorPage slug="gst-calculator" />} />
              <Route path="/hra-calculator" element={<CalculatorPage slug="hra-calculator" />} />
              <Route path="/sip-calculator" element={<CalculatorPage slug="sip-calculator" />} />
              <Route path="/capital-gains-calculator" element={<CalculatorPage slug="capital-gains-calculator" />} />
              <Route path="/notifications" element={<NotificationsList />} />
              <Route path="/notifications/:slug" element={<NotificationDetail />} />
              <Route path="/:slug" element={<SEOLandingPage />} />
              <Route path="*" element={<SEOLandingPage />} />
            </Routes>
          </Suspense>
        </Layout>
      </BrowserRouter>
    </HelmetProvider>
  );
}
