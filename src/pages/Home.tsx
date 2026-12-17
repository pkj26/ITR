import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { CheckCircle2, FileText, TrendingUp, Briefcase, ShieldCheck, Building2, Receipt, FileSpreadsheet, Star, Award, Users, ThumbsUp, Calculator, Home as HomeIcon, Percent, PieChart, Landmark, BadgeCheck, Clock, FileCheck, Scissors, Headset, MapPin, Mail, Phone, ExternalLink, Settings, Eye } from 'lucide-react';
import { GSTCalculator, SIPCalculator, HRACalculator, IncomeTaxCalculator, CapitalGainsCalculator } from '../components/Calculators';
import heroImage from '../assets/images/indian_woman_phone_isolated_1779176340460.png';
import SEO from '../components/SEO';
import KarSevaPromoVideo from '../components/KarSevaPromoVideo';
import GSTLeadHub from '../components/GSTLeadHub';

export default function Home() {
  const [activeCalculator, setActiveCalculator] = useState<string>('income-tax');
  const [isDesktop, setIsDesktop] = useState(true);
  const [isFormSubmitted, setIsFormSubmitted] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleWhatsAppRedirect = (planName?: string) => {
    const text = encodeURIComponent(
      planName 
        ? `Hello KarSeva! I'm interested in your "${planName}" plan. Please guide me through the steps, required documents, and payment.` 
        : 'Hello KarSeva! I am looking for online tax filing and business compliance assistance. Please connect me with a tax expert.'
    );
    window.open(`https://wa.me/919783699635?text=${text}`, '_blank');
  };

  return (
    <main className="flex-grow">
      <SEO 
        title="Online ITR Filing India & GST Registration Jaipur | KarSeva"
        description="File Income Tax Return (ITR) online across India and get fast-track GST registration in Jaipur with certified CAs. Maximum tax refund & 100% compliance."
        keywords="Online ITR Filing India, GST Registration Jaipur, fast track GST registration, GST return filing Jaipur, CA in Vidyadhar Nagar Jaipur, best CA in Jaipur, company registration Jaipur, income tax return online, tax consultant near me, GST notice reply CA, KarSeva"
        url="https://karseva.in/"
      />
      {/* ClearTax-like Hero Section */}
      <section className="bg-white relative pb-6 md:pb-8 lg:pb-10 overflow-visible">
        <div className="absolute inset-0 bg-white z-0"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid md:grid-cols-2 gap-6 lg:gap-4 items-center">
            {/* Left Content */}
            <motion.div 
              initial={isDesktop ? { opacity: 0, x: -50 } : false}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex flex-col items-start text-left space-y-6 md:space-y-8 relative z-10 w-full max-w-2xl pt-2 md:pt-6 lg:pt-8"
            >
              
              {/* Top Badge */}
              <motion.div 
                initial={isDesktop ? { opacity: 0, y: 20 } : false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="flex items-center bg-white rounded-full p-1 pr-4 shadow-sm border border-slate-100/50 backdrop-blur w-fit"
              >
                <span className="bg-[#00d084] text-white px-3 py-1.5 rounded-full text-xs sm:text-sm font-bold tracking-wide">
                  Income Tax e Filing
                </span>
                <span className="text-slate-700 font-bold text-xs sm:text-sm ml-3">
                  <span className="text-[#00d084]">₹1766.69 Cr</span> Refund processed last year
                </span>
              </motion.div>
              
              {/* Heading */}
              <div className="space-y-4 w-full">
                <motion.h1 
                  initial={isDesktop ? { opacity: 0, y: 20 } : false}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                  className="text-4xl sm:text-5xl lg:text-[3.25rem] font-bold text-slate-900 leading-[1.12] tracking-tight"
                >
                  Online ITR Filing India &amp; GST Registration Jaipur
                </motion.h1>
                <motion.p 
                  initial={isDesktop ? { opacity: 0, y: 20 } : false}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  className="text-xl sm:text-2xl text-slate-600 font-medium tracking-wide"
                >
                  Seamless online filing by Tax Experts
                </motion.p>
              </div>

              {/* Call to action */}
              <motion.button 
                initial={isDesktop ? { opacity: 0, y: 20 } : false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                whileHover={isDesktop ? { scale: 1.05 } : {}}
                whileTap={isDesktop ? { scale: 0.95 } : {}}
                onClick={() => handleWhatsAppRedirect('Expert Consultation (Hero)')} className="bg-[#FFB400] hover:bg-[#e6a200] text-[#1D3557] font-bold py-3.5 px-10 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 text-lg w-full sm:w-auto"
              >
                File Now
              </motion.button>
            </motion.div>

            {/* Right Content - Visual/Image */}
            <div className="relative w-full h-[250px] sm:h-[350px] md:h-[450px] lg:h-[550px] flex justify-center md:justify-end items-end mt-4 md:mt-0 lg:pt-6">
              {/* Image of smiling woman */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="absolute inset-0 flex justify-center md:justify-end items-end overflow-visible origin-bottom"
              >
                 <img 
                    src={heroImage} 
                    alt="Professional Indian Woman Filing Taxes"
                    fetchPriority="high"
                    decoding="async"
                    width="450"
                    height="550"
                    className="object-contain h-full w-auto max-w-full scale-110 sm:scale-[1.2] md:scale-125 lg:scale-[1.3] origin-bottom"
                 />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold uppercase tracking-widest text-blue-600 mb-2">Why Choose Us</h2>
            <p className="text-4xl font-bold text-slate-900">Professional Tax & Legal Services</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {/* Trusted */}
            <div className="flex flex-col items-center text-center">
              <img 
                src="/src/assets/images/why_choose_us_trust_v2_1794136789915.jpg" 
                alt="Trusted by 1M+ Users"
                className="w-32 h-32 rounded-full object-contain bg-white mb-8 shadow-lg"
              />
              <h3 className="text-xl font-bold text-slate-900 mb-3">Trusted by 1M+</h3>
              <p className="text-slate-600 leading-relaxed">
                Over 1 million customers in India trust KarSeva for seamless and accurate tax filing.
              </p>
            </div>

            {/* Experience */}
            <div className="flex flex-col items-center text-center">
              <img 
                src="/src/assets/images/why_choose_us_expertise_v2_1794136790390.jpg" 
                alt="CA Expertise"
                className="w-32 h-32 rounded-full object-contain bg-white mb-8 shadow-lg"
              />
              <h3 className="text-xl font-bold text-slate-900 mb-3">CA Expertise</h3>
              <p className="text-slate-600 leading-relaxed">
                Our certified Chartered Accountants ensure your tax returns and compliance are 100% accurate.
              </p>
            </div>

            {/* Recognition */}
            <div className="flex flex-col items-center text-center">
              <img 
                src="/src/assets/images/why_choose_us_recognition_v2_1794136789699.jpg" 
                alt="Government Recognition"
                className="w-32 h-32 rounded-full object-contain bg-white mb-8 shadow-lg"
              />
              <h3 className="text-xl font-bold text-slate-900 mb-3">Recognized</h3>
              <p className="text-slate-600 leading-relaxed">
                Authorized platform for secure tax compliance, recognized for excellence, trust, and integrity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 bg-slate-50 border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-sm font-bold uppercase tracking-widest text-indigo-600 mb-2">Our Services</h2>
            <p className="text-3xl sm:text-4xl font-bold text-slate-900">Comprehensive Compliance Solutions</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-slate-200">
              <h3 className="text-xl font-bold text-slate-900 mb-4">Financial Management</h3>
              <p className="text-slate-600">Get a clear, real-time view of your income and expenses to better manage your finances.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-slate-200">
              <h3 className="text-xl font-bold text-slate-900 mb-4">Easy Tax Filing</h3>
              <p className="text-slate-600">Our platform simplifies tax returns, saving you time and ensuring accuracy.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-slate-200">
              <h3 className="text-xl font-bold text-slate-900 mb-4">Accurate Calculations</h3>
              <p className="text-slate-600">Automatic tax calculations ensure you know exactly what to set aside for liabilities.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-slate-200">
              <h3 className="text-xl font-bold text-slate-900 mb-4">Maximize Deductions</h3>
              <p className="text-slate-600">We provide actionable tax-saving tips to reduce your liability significantly.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-slate-200">
              <h3 className="text-xl font-bold text-slate-900 mb-4">Expert Support</h3>
              <p className="text-slate-600">Access our India-based team of tax professionals whenever you need assistance.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section (ITR Filing) */}
      <section id="itr-filing" className="py-6 md:py-8 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-4 md:mb-6">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Simple Pricing. No Hidden Fees.</h2>
            <p className="text-slate-600 text-lg">Select the plan that matches your income sources.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            
            {/* Plan 1: Salaried */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 flex flex-col hover:shadow-lg transition-shadow relative">
              <div className="mb-6">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mb-4">
                  <FileText className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Salaried Individual</h3>
                <p className="text-slate-500 text-sm mt-2 h-10">Best for simple salary and interest income.</p>
              </div>
              <div className="mb-6">
                <span className="text-3xl font-bold text-slate-900">₹499</span>
                <span className="text-slate-500 text-sm line-through ml-2">₹999</span>
              </div>
              <ul className="space-y-3 mb-8 flex-grow">
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-600 text-sm">Income from single/multiple salaries</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-600 text-sm">Income from Bank Interest / FD</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-600 text-sm">Claim HRA, 80C & other deductions</span>
                </li>
              </ul>
              <button onClick={() => handleWhatsAppRedirect('Salaried ITR')} className="w-full bg-blue-50 text-blue-700 font-bold py-3 rounded-lg hover:bg-blue-600 hover:text-white transition">
                Buy Now
              </button>
            </div>

            {/* Plan 2: Capital Gains (Most Popular) */}
            <div className="bg-white rounded-2xl shadow-md border-2 border-blue-600 p-8 flex flex-col relative transform md:-translate-y-4">
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                Most Popular
              </div>
              <div className="mb-6">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mb-4">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Capital Gains / Crypto</h3>
                <p className="text-slate-500 text-sm mt-2 h-10">For traders, investors & Mutual Fund holders.</p>
              </div>
              <div className="mb-6">
                <span className="text-3xl font-bold text-slate-900">₹1,499</span>
                <span className="text-slate-500 text-sm line-through ml-2">₹2,499</span>
              </div>
              <ul className="space-y-3 mb-8 flex-grow">
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-600 text-sm">Includes Salaried Plan features</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-600 text-sm">Capital gains from Shares & Mutual Funds</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-600 text-sm">Cryptocurrency & VDA Tax computation</span>
                </li>
              </ul>
              <button onClick={() => handleWhatsAppRedirect('Capital Gains / Crypto')} className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition shadow-md">
                Buy Now
              </button>
            </div>

            {/* Plan 3: Business & Professional */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 flex flex-col hover:shadow-lg transition-shadow relative">
              <div className="mb-6">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mb-4">
                  <Briefcase className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Business & Profession</h3>
                <p className="text-slate-500 text-sm mt-2 h-10">For Freelancers, Consultants & small businesses.</p>
              </div>
              <div className="mb-6">
                <span className="text-3xl font-bold text-slate-900">₹2,499</span>
                <span className="text-slate-500 text-sm line-through ml-2">₹3,999</span>
              </div>
              <ul className="space-y-3 mb-8 flex-grow">
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-600 text-sm">Intraday & F&O Trading</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-600 text-sm">Freelance, Gig workers & Consultants (Section 44ADA)</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-600 text-sm">Small businesses (Section 44AD)</span>
                </li>
              </ul>
              <button onClick={() => handleWhatsAppRedirect('Business & Profession')} className="w-full bg-blue-50 text-blue-700 font-bold py-3 rounded-lg hover:bg-blue-600 hover:text-white transition">
                Buy Now
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* How it Works Section for Trust */}
      <section className="py-6 md:py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-3 md:mb-4">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">How our CA-Assisted Filing Works</h2>
            <div className="flex justify-center items-center gap-2 text-blue-700 bg-blue-50 px-5 py-2.5 rounded-full inline-flex mx-auto border border-blue-200 shadow-sm">
              <ShieldCheck className="w-5 h-5 flex-shrink-0" />
              <span className="font-semibold text-sm md:text-base">100% Secure & Trusted. Govt. Authorized CA Experts. Your Data is Guaranteed Safe.</span>
            </div>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8 text-center relative max-w-6xl mx-auto">
            {/* Connecting line for visual flow on desktop */}
            <div className="hidden md:block absolute top-6 left-[12.5%] right-[12.5%] h-0.5 bg-blue-100 z-0"></div>
            
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl mb-4 ring-8 ring-white shadow-sm">1</div>
              <h3 className="font-bold text-slate-900 mb-2 text-lg">Buy a Plan</h3>
              <p className="text-sm text-slate-600">Select and purchase the plan that best fits your income profile.</p>
            </div>
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl mb-4 ring-8 ring-white shadow-sm">2</div>
              <h3 className="font-bold text-slate-900 mb-2 text-lg">CA Contacts You</h3>
              <p className="text-sm text-slate-600">Our expert CA will personally call you to coordinate and securely collect details.</p>
            </div>
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl mb-4 ring-8 ring-white shadow-sm">3</div>
              <h3 className="font-bold text-slate-900 mb-2 text-lg">Step-by-Step Info</h3>
              <p className="text-sm text-slate-600">We keep you informed step-by-step as we prepare your tax return.</p>
            </div>
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl mb-4 ring-8 ring-white shadow-sm">4</div>
              <h3 className="font-bold text-slate-900 mb-2 text-lg">ITR Filed</h3>
              <p className="text-sm text-slate-600">After approval, we file it accurately to ensure maximum tax savings.</p>
            </div>
          </div>
          <div className="mt-12 text-center flex flex-col items-center">
             <p className="text-slate-500 mb-6">Need a custom plan for business or capital gains?</p>
             <Link to="/pricing" className="inline-flex items-center gap-2 bg-[#1D3557] hover:bg-[#162a45] text-white font-bold py-3 px-8 rounded-full transition shadow-lg hover:-translate-y-1 transform">
               View All Pricing & Plans
               <svg fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
             </Link>
          </div>
        </div>
      </section>

      {/* GST Services Section */}
      <section id="gst-services" className="py-6 md:py-8 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-4 md:mb-6">
            <div className="inline-block bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm font-semibold mb-3">For Businesses</div>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Complete GST Solutions</h2>
            <p className="text-slate-600 text-lg">Hassle-free GST Registration and Return Filing by Experts.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            
            {/* Plan 1: GST Registration */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 flex flex-col hover:shadow-lg transition-shadow">
              <div className="mb-6">
                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-600 mb-4">
                  <Building2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">GST Registration</h3>
                <p className="text-slate-500 text-sm mt-2 h-10">Fast & hassle-free GSTIN generation for your new business.</p>
              </div>
              <div className="mb-6">
                <span className="text-3xl font-bold text-slate-900">₹1,499</span>
                <span className="text-slate-500 text-sm ml-2">/ one-time</span>
              </div>
              <ul className="space-y-3 mb-8 flex-grow">
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-600 text-sm">Filing of Application for Registration</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-600 text-sm">ARN & GSTIN Generation</span>
                </li>
                 <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-600 text-sm">Dedicated Expert Support</span>
                </li>
              </ul>
              <button onClick={() => handleWhatsAppRedirect('GST Registration')} className="w-full bg-indigo-50 text-indigo-700 font-bold py-3 rounded-lg hover:bg-indigo-600 hover:text-white transition">
                Get Registered
              </button>
            </div>

            {/* Plan 2: GST Return (Popular) */}
            <div className="bg-white rounded-2xl shadow-md border-2 border-indigo-600 p-8 flex flex-col relative transform md:-translate-y-4">
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-indigo-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                Recommended
              </div>
              <div className="mb-6">
                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-600 mb-4">
                  <FileSpreadsheet className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">GST Return Filing</h3>
                <p className="text-slate-500 text-sm mt-2 h-10">Monthly / Quarterly filing of GSTR-1 & GSTR-3B.</p>
              </div>
              <div className="mb-6">
                <span className="text-3xl font-bold text-slate-900">₹7,999</span>
                <span className="text-slate-500 text-sm ml-2">/ year</span>
              </div>
               <ul className="space-y-3 mb-8 flex-grow">
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-600 text-sm">Filing of GSTR-1 and GSTR-3B</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-600 text-sm">Input Tax Credit (ITC) Reconciliation</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-600 text-sm">GSTR-2A/2B match & advice</span>
                </li>
              </ul>
              <button onClick={() => handleWhatsAppRedirect('GST Return Filing')} className="w-full bg-indigo-600 text-white font-bold py-3 rounded-lg hover:bg-indigo-700 transition shadow-md">
                Buy Now
              </button>
            </div>

            {/* Plan 3: Nil GST */}
             <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 flex flex-col hover:shadow-lg transition-shadow">
              <div className="mb-6">
                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-600 mb-4">
                  <Receipt className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Nil GST Return</h3>
                <p className="text-slate-500 text-sm mt-2 h-10">For businesses with NO sales/purchases in a period.</p>
              </div>
              <div className="mb-6">
                <span className="text-3xl font-bold text-slate-900">₹1,999</span>
                <span className="text-slate-500 text-sm ml-2">/ year</span>
              </div>
              <ul className="space-y-3 mb-8 flex-grow">
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-600 text-sm">Timely Nil Return Filing</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-600 text-sm">Keep GSTIN active & penalty-free</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-600 text-sm">Compliance alert reminders</span>
                </li>
              </ul>
              <button onClick={() => handleWhatsAppRedirect('Nil GST Return')} className="w-full bg-indigo-50 text-indigo-700 font-bold py-3 rounded-lg hover:bg-indigo-600 hover:text-white transition">
                Buy Now
              </button>
            </div>

          </div>

          {/* Interactive GST Lead & Consultation Generator */}
          <div className="mt-8">
            <GSTLeadHub />
          </div>
        </div>
      </section>

      {/* How it Works Section for GST */}
      <section className="py-6 md:py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-3 md:mb-4">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">How our GST Services Work</h2>
            <div className="flex justify-center items-center gap-2 text-indigo-700 bg-indigo-50 px-5 py-2.5 rounded-full inline-flex mx-auto border border-indigo-200 shadow-sm">
              <ShieldCheck className="w-5 h-5 flex-shrink-0" />
              <span className="font-semibold text-sm md:text-base">100% Accurate & Penalty-Free. Monitored by Top GST Experts.</span>
            </div>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8 text-center relative max-w-6xl mx-auto">
            {/* Connecting line for visual flow on desktop */}
            <div className="hidden md:block absolute top-6 left-[12.5%] right-[12.5%] h-0.5 bg-indigo-100 z-0"></div>
            
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-xl mb-4 ring-8 ring-white shadow-sm">1</div>
              <h3 className="font-bold text-slate-900 mb-2 text-lg">Share Documents</h3>
              <p className="text-sm text-slate-600">Securely upload your sales, purchase invoices, and bank statements.</p>
            </div>
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-xl mb-4 ring-8 ring-white shadow-sm">2</div>
              <h3 className="font-bold text-slate-900 mb-2 text-lg">ITC Verification</h3>
              <p className="text-sm text-slate-600">Our experts verify GSTR-2A/2B to ensure maximum & accurate Input Tax Credit claim.</p>
            </div>
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-xl mb-4 ring-8 ring-white shadow-sm">3</div>
              <h3 className="font-bold text-slate-900 mb-2 text-lg">Review Draft</h3>
              <p className="text-sm text-slate-600">We share the prepared GST summary and tax liability calculation for your approval.</p>
            </div>
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-xl mb-4 ring-8 ring-white shadow-sm">4</div>
              <h3 className="font-bold text-slate-900 mb-2 text-lg">File & Confirm</h3>
              <p className="text-sm text-slate-600">Post approval, we file it on the GST portal and share the acknowledgment receipt (ARN).</p>
            </div>
          </div>
        </div>
      </section>

      {/* Company Registration Section */}
      <section id="company-registration" className="py-6 md:py-8 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-4 md:mb-6">
            <div className="inline-block bg-teal-100 text-teal-800 px-3 py-1 rounded-full text-sm font-semibold mb-3">Startup Services</div>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Start & Protect Your Business</h2>
            <p className="text-slate-600 text-lg">Register your company and secure your brand with our premium legal team.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            
            {/* Plan 1: Pvt Ltd */}
            <div className="bg-white rounded-2xl shadow-md border-2 border-teal-600 p-8 flex flex-col relative transform md:-translate-y-4">
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-teal-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                Most Popular
              </div>
              <div className="mb-6">
                <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center text-teal-600 mb-4">
                  <Building2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Private Limited Company</h3>
                <p className="text-slate-500 text-sm mt-2 h-10">Best for growing startups raising funds.</p>
              </div>
              <div className="mb-6">
                <span className="text-3xl font-bold text-slate-900">₹7,999</span>
                <span className="text-slate-500 text-sm ml-2">+ Govt Fees</span>
              </div>
              <ul className="space-y-3 mb-8 flex-grow">
                <li className="flex items-start"><CheckCircle2 className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" /><span className="text-slate-600 text-sm">DIN & DSC for 2 Directors</span></li>
                <li className="flex items-start"><CheckCircle2 className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" /><span className="text-slate-600 text-sm">Drafting of MOA & AOA</span></li>
                <li className="flex items-start"><CheckCircle2 className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" /><span className="text-slate-600 text-sm">PAN, TAN & Bank Account Setup</span></li>
              </ul>
              <button onClick={() => handleWhatsAppRedirect('Pvt Ltd Company Registration')} className="w-full bg-teal-600 text-white font-bold py-3 rounded-lg hover:bg-teal-700 transition shadow-md">Get Started</button>
            </div>

            {/* Plan 2: LLP */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 flex flex-col hover:shadow-lg transition-shadow">
              <div className="mb-6">
                <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center text-teal-600 mb-4">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">LLP Registration</h3>
                <p className="text-slate-500 text-sm mt-2 h-10">Limited Liability Partnership for agencies.</p>
              </div>
              <div className="mb-6">
                <span className="text-3xl font-bold text-slate-900">₹4,999</span>
                <span className="text-slate-500 text-sm ml-2">+ Govt Fees</span>
              </div>
              <ul className="space-y-3 mb-8 flex-grow">
                <li className="flex items-start"><CheckCircle2 className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" /><span className="text-slate-600 text-sm">DIN & DSC for 2 Partners</span></li>
                <li className="flex items-start"><CheckCircle2 className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" /><span className="text-slate-600 text-sm">LLP Agreement Drafting</span></li>
                <li className="flex items-start"><CheckCircle2 className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" /><span className="text-slate-600 text-sm">Certificate of Incorporation</span></li>
              </ul>
              <button onClick={() => handleWhatsAppRedirect('LLP Registration')} className="w-full bg-teal-50 text-teal-700 font-bold py-3 rounded-lg hover:bg-teal-600 hover:text-white transition">Get Started</button>
            </div>

            {/* Plan 3: Trademark */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 flex flex-col hover:shadow-lg transition-shadow">
              <div className="mb-6">
                <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center text-teal-600 mb-4">
                  <BadgeCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Trademark Registration</h3>
                <p className="text-slate-500 text-sm mt-2 h-10">Protect your brand name and logo natively.</p>
              </div>
              <div className="mb-6">
                <span className="text-3xl font-bold text-slate-900">₹1,999</span>
                <span className="text-slate-500 text-sm ml-2">+ Govt Fees</span>
              </div>
              <ul className="space-y-3 mb-8 flex-grow">
                <li className="flex items-start"><CheckCircle2 className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" /><span className="text-slate-600 text-sm">Comprehensive Name Search</span></li>
                <li className="flex items-start"><CheckCircle2 className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" /><span className="text-slate-600 text-sm">Application Filing (TM-A)</span></li>
                <li className="flex items-start"><CheckCircle2 className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" /><span className="text-slate-600 text-sm">Use ™ Symbol Instantly</span></li>
              </ul>
              <button onClick={() => handleWhatsAppRedirect('Trademark Registration')} className="w-full bg-teal-50 text-teal-700 font-bold py-3 rounded-lg hover:bg-teal-600 hover:text-white transition">Get Started</button>
            </div>
          </div>
        </div>
      </section>

      {/* Free Tax & Financial Tools Section */}
      <section id="tax-tools" className="py-12 md:py-16 bg-slate-50/70 border-t border-orange-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Card in "Let's get you started" Theme */}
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

          {/* Tool Navigation Tabs */}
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

          {/* Active Calculator Render Area */}
          <div className="mt-4">
            {activeCalculator === 'income-tax' && <IncomeTaxCalculator />}
            {activeCalculator === 'hra' && <HRACalculator />}
            {activeCalculator === 'gst' && <GSTCalculator />}
            {activeCalculator === 'sip' && <SIPCalculator />}
            {activeCalculator === 'capital-gains' && <CapitalGainsCalculator />}
          </div>
        </div>
      </section>

      {/* SEO FAQ Section */}
      <section itemScope itemType="https://schema.org/FAQPage" className="py-6 md:py-8 bg-white border-t-4 border-amber-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-4 md:mb-6">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-slate-600 text-lg">Common questions about online ITR filing, GST registration, and company compliance in India.</p>
          </div>
          
          <div className="space-y-6">
            {/* FAQ 1 */}
            <div itemScope itemProp="mainEntity" itemType="https://schema.org/Question" className="bg-slate-50 rounded-xl p-6 border border-slate-100">
              <h3 itemProp="name" className="text-lg font-bold text-slate-900 mb-2">How to file ITR online in India?</h3>
              <div itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                <p itemProp="text" className="text-slate-600">You can easily file your Income Tax Return (ITR) online in India through the KarSeva platform. Just select your applicable plan, upload your Form 16, and our expert CAs will prepare and e-file your ITR directly with the Income Tax Department to ensure maximum tax refund.</p>
              </div>
            </div>

            {/* FAQ 2 */}
            <div itemScope itemProp="mainEntity" itemType="https://schema.org/Question" className="bg-slate-50 rounded-xl p-6 border border-slate-100">
              <h3 itemProp="name" className="text-lg font-bold text-slate-900 mb-2">Is CA assistance required for ITR filing?</h3>
              <div itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                <p itemProp="text" className="text-slate-600">While you can file ITR yourself on the government portal, CA-assisted filing ensures 100% accuracy. A Chartered Accountant helps claim maximum tax deductions under sections like 80C, 80D, and HRA, and significantly reduces the risk of receiving a defective return notice from the IT department.</p>
              </div>
            </div>

            {/* FAQ 3 */}
            <div itemScope itemProp="mainEntity" itemType="https://schema.org/Question" className="bg-slate-50 rounded-xl p-6 border border-slate-100">
              <h3 itemProp="name" className="text-lg font-bold text-slate-900 mb-2">When is GST Registration mandatory?</h3>
              <div itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                <p itemProp="text" className="text-slate-600">GST Registration is legally mandatory for businesses involved in the intra-state supply of goods if their turnover exceeds ₹40 Lakhs (₹20 Lakhs for special category states). For service providers, the threshold is ₹20 Lakhs. It is also mandatory regardless of turnover for inter-state suppliers and e-commerce aggregators.</p>
              </div>
            </div>

            {/* FAQ 4 */}
            <div itemScope itemProp="mainEntity" itemType="https://schema.org/Question" className="bg-slate-50 rounded-xl p-6 border border-slate-100">
              <h3 itemProp="name" className="text-lg font-bold text-slate-900 mb-2">What is required for Private Limited Company Registration in India?</h3>
              <div itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                <p itemProp="text" className="text-slate-600">To register a Private Limited Company, you need a minimum of 2 directors and 2 shareholders. Documents required include PAN cards, Aadhaar cards, bank statements of directors, and a utility bill for the registered office address. KarSeva handles the DIN, DSC, name approval, MOA, and AOA drafting process online.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews & Trust Section */}
      <section className="py-6 md:py-8 bg-slate-50 border-t-4 border-amber-500 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-4 md:mb-6">
            <div className="inline-flex items-center justify-center gap-1 mb-4">
              <Star className="w-6 h-6 text-amber-700 fill-amber-400" />
              <Star className="w-6 h-6 text-amber-700 fill-amber-400" />
              <Star className="w-6 h-6 text-amber-700 fill-amber-400" />
              <Star className="w-6 h-6 text-amber-700 fill-amber-400" />
              <Star className="w-6 h-6 text-amber-700 fill-amber-400" />
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Trusted by Millions of Indians</h2>
            <p className="text-slate-600 text-lg">For over a decade, we've been helping individuals and businesses stay compliant.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Review 1 */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition">
              <div className="flex text-amber-700 mb-4">
                <Star className="w-4 h-4 fill-amber-400" /><Star className="w-4 h-4 fill-amber-400" /><Star className="w-4 h-4 fill-amber-400" /><Star className="w-4 h-4 fill-amber-400" /><Star className="w-4 h-4 fill-amber-400" />
              </div>
              <p className="text-slate-700 italic mb-6">"I've been using KarSeva since 2016. Their CA team is phenomenal. They spotted deductions I didn't even know existed. Highly professional and deeply knowledgeable."</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center text-amber-700 font-bold text-lg">RS</div>
                <div>
                  <h4 className="font-bold text-slate-900">Rahul Sharma</h4>
                  <p className="text-xs text-slate-500">IT Professional, Bangalore</p>
                </div>
              </div>
            </div>

            {/* Review 2 */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition">
              <div className="flex text-amber-700 mb-4">
                <Star className="w-4 h-4 fill-amber-400" /><Star className="w-4 h-4 fill-amber-400" /><Star className="w-4 h-4 fill-amber-400" /><Star className="w-4 h-4 fill-amber-400" /><Star className="w-4 h-4 fill-amber-400" />
              </div>
              <p className="text-slate-700 italic mb-6">"As a stock trader, calculating Capital Gains is a nightmare. The CA handled my entire portfolio perfectly directly from my broker statements. Total peace of mind."</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center text-amber-700 font-bold text-lg">AP</div>
                <div>
                  <h4 className="font-bold text-slate-900">Ankit Patel</h4>
                  <p className="text-xs text-slate-500">Stock Trader, Mumbai</p>
                </div>
              </div>
            </div>

            {/* Review 3 */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition">
              <div className="flex text-amber-700 mb-4">
                <Star className="w-4 h-4 fill-amber-400" /><Star className="w-4 h-4 fill-amber-400" /><Star className="w-4 h-4 fill-amber-400" /><Star className="w-4 h-4 fill-amber-400" /><Star className="w-4 h-4 fill-amber-400" />
              </div>
              <p className="text-slate-700 italic mb-6">"Handed over our firm's GST filing to them 3 years ago and never looked back. 100% compliance, zero penalties, and the support team is always reachable via phone."</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center text-amber-700 font-bold text-lg">MD</div>
                <div>
                  <h4 className="font-bold text-slate-900">Meera Das</h4>
                  <p className="text-xs text-slate-500">Agency Owner, Delhi</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5-Second Promo & Google Analytics Section */}
      <section className="bg-slate-100 py-16 border-t border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-[#E8891A] font-bold text-xs uppercase tracking-widest bg-amber-50 px-3 py-1.5 rounded-full border border-amber-200">
              EXPLORE KARSEVA
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
              A 5-Second Introduction to KarSeva
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              Watch our rapid 5-second cinematic motion card loop below to understand why over 1 million Indians trust KarSeva.in with their taxes.
            </p>
          </div>

          {/* Interactive 5-Sec Video Promo Card */}
          <div className="max-w-4xl mx-auto">
            <KarSevaPromoVideo />
          </div>

        </div>
      </section>

      {/* Office Address & Interactive Google Map Section */}
      <section id="contact-us" className="bg-white py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Left side: Styled Address and Contact details */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="text-[#1D3557] font-bold text-xs uppercase tracking-widest bg-slate-100 px-3 py-1.5 rounded-full">
                  OUR OFFICE LOCATION
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
                  Visit Our Headquarters
                </h2>
                <p className="text-slate-600 text-sm mt-2 leading-relaxed">
                  Have document-related queries or need face-to-face CA consultation? Drop by our office in Jaipur. Our support experts and tax planners are ready to assist you.
                </p>
              </div>

              {/* Specific Contact Points */}
              <div className="space-y-4">
                {/* Physical Address */}
                <div className="flex gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-[#E8891A] shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">KarSeva</h4>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      F51 Alankar Plaza, Central Spine, Vidyadhar Nagar,<br />
                      Jaipur, Rajasthan 302039, IN
                    </p>
                  </div>
                </div>

                {/* Direct Phone Number */}
                <div className="flex gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Call Support Desk</h4>
                    <p className="text-xs mt-1 font-semibold text-slate-700">
                      <a href="tel:+919783699635" className="hover:text-[#1D3557] underline">+919783699635</a>
                    </p>
                  </div>
                </div>

                {/* Email Support */}
                <div className="flex gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Email Inquiries</h4>
                    <p className="text-xs mt-1 font-semibold text-slate-700">
                      <a href="mailto:Karsevaa2026@gmail.com" className="hover:text-[#1D3557]">Karsevaa2026@gmail.com</a>
                    </p>
                  </div>
                </div>

                {/* Timings */}
                <div className="flex gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Office Timings</h4>
                    <p className="text-xs text-slate-600 mt-1">
                      Mo-Sa 10:00-19:00
                    </p>
                  </div>
                </div>
              </div>

              {/* CTA link to open in external maps */}
              <a 
                href="https://maps.google.com/?q=F51+alankar+plaza+vidhaydhar+nagar+Jaipur+Rajasthan+302039" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#1D3557] hover:bg-[#162a45] text-white px-6 py-3 rounded-full font-bold text-sm shadow-md transition transform hover:-translate-y-0.5"
              >
                Get Directions on Google Maps <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            {/* Right side: Interactive Google Map Iframe with premium frame */}
            <div className="lg:col-span-7">
              <div className="relative bg-slate-100 rounded-2xl p-2.5 shadow-xl border border-slate-200">
                <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-lg text-xs font-bold text-slate-800 shadow border border-slate-200/50 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  Jaipur Headquarters
                </div>
                
                {/* Embedded Map pointing to user's address */}
                <iframe
                  title="KarSeva Jaipur Office Map Location"
                  src="https://maps.google.com/maps?q=F51%20alankar%20plaza%20vidhaydhar%20nagar%20Jaipur%20Rajasthan%20302039&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-[420px] rounded-xl border-0 relative z-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Enquiry Form & CTA Section */}
      <section className="bg-[#1D3557] py-12 md:py-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full bg-[#FFB400]/20 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 rounded-full bg-blue-400/10 blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            
            {/* CTA Text */}
            <div className="text-left text-white space-y-6">
              <h2 className="text-3xl sm:text-4xl font-bold mb-2">Have Questions? Let's Talk!</h2>
              <p className="text-slate-300 text-lg max-w-xl">
                Get connected with a dedicated CA today and ensure you get the right advice for your business and personal taxes. Share your details and we will get back to you within 24 hours.
              </p>
              
              <div className="flex gap-4 items-center">
                <button onClick={() => handleWhatsAppRedirect('General Enquiry')} className="bg-[#FFB400] text-[#1D3557] font-bold text-lg px-8 py-3 rounded-full shadow-lg hover:bg-[#e6a200] transition transform hover:-translate-y-1">
                  Chat on WhatsApp
                </button>
                <a href="tel:+919783699635" className="bg-white/10 hover:bg-white/20 text-white font-bold text-lg px-8 py-3 rounded-full shadow-lg backdrop-blur-sm transition border border-white/20">
                  Call Us
                </a>
              </div>
            </div>

            {/* Form */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-2xl relative w-full max-w-md mx-auto lg:mx-0 lg:ml-auto">
               <h3 className="text-2xl font-bold text-slate-900 mb-6">Request a Callback</h3>
               {isFormSubmitted ? (
                 <div className="bg-amber-50 border border-amber-200 rounded-lg p-6 text-center space-y-4">
                   <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto text-amber-600">
                     <CheckCircle2 className="w-8 h-8" />
                   </div>
                   <h4 className="text-xl font-bold text-amber-800">Thank You!</h4>
                   <p className="text-amber-700 text-sm">
                     We have received your request. Our expert will call you shortly.
                   </p>
                   <button 
                     onClick={() => setIsFormSubmitted(false)}
                     className="mt-4 text-amber-600 hover:text-amber-800 font-semibold text-sm transition"
                   >
                     Submit Another Request
                   </button>
                 </div>
               ) : (
                 <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setIsFormSubmitted(true); }}>
                   <div>
                     <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                     <input type="text" required placeholder="John Doe" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition" />
                   </div>
                   <div>
                     <label className="block text-sm font-medium text-slate-700 mb-1">Mobile Number</label>
                     <input type="tel" required placeholder="+91 9876543210" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition" />
                   </div>
                   <div>
                     <label className="block text-sm font-medium text-slate-700 mb-1">Service Required</label>
                     <select className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition">
                       <option>ITR Filing</option>
                       <option>GST Registration & Filing</option>
                       <option>Company Registration</option>
                       <option>Tax Planning Consultation</option>
                       <option>Other</option>
                     </select>
                   </div>
                   <button type="submit" className="w-full bg-[#1D3557] hover:bg-[#162a45] text-white font-bold py-3 rounded-lg transition-colors mt-2">
                     Submit Request
                   </button>
                 </form>
               )}
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
