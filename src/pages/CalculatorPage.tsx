import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calculator, Home as HomeIcon, Percent, TrendingUp, PieChart, MessageCircle, ChevronRight } from 'lucide-react';
import SEO from '../components/SEO';
import {
  IncomeTaxCalculator,
  GSTCalculator,
  HRACalculator,
  SIPCalculator,
  CapitalGainsCalculator
} from '../components/Calculators';

import { CALCULATOR_PAGES, CalculatorSlug } from '../data/calculatorPages';
export type { CalculatorSlug };
export { CALCULATOR_PAGES };

const TOOL_ICON: Record<CalculatorSlug, React.ReactNode> = {
  'income-tax-calculator': <Calculator className="w-4 h-4" />,
  'gst-calculator': <Percent className="w-4 h-4" />,
  'hra-calculator': <HomeIcon className="w-4 h-4" />,
  'sip-calculator': <TrendingUp className="w-4 h-4" />,
  'capital-gains-calculator': <PieChart className="w-4 h-4" />
};

export default function CalculatorPage({ slug }: { slug: CalculatorSlug }) {
  const meta = CALCULATOR_PAGES[slug];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [slug]);

  const handleWhatsApp = () => {
    const msg = encodeURIComponent(`Hello KarSeva! I used the ${meta.navLabel} Calculator and want CA assistance with my filing.`);
    window.open(`https://wa.me/919783699635?text=${msg}`, '_blank', 'noopener,noreferrer');
  };

  const schema = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://karseva.in/" },
          { "@type": "ListItem", "position": 2, "name": `${meta.navLabel} Calculator`, "item": `https://karseva.in/${meta.slug}` }
        ]
      },
      {
        "@type": "WebApplication",
        "name": meta.h1,
        "url": `https://karseva.in/${meta.slug}`,
        "applicationCategory": "FinanceApplication",
        "operatingSystem": "All",
        "description": meta.metaDescription,
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" }
      },
      {
        "@type": "FAQPage",
        "mainEntity": meta.faqs.map((faq) => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
        }))
      }
    ]
  });

  return (
    <main className="flex-grow bg-[#FFF8F3]/40 py-10 sm:py-12">
      <SEO
        title={meta.metaTitle}
        description={meta.metaDescription}
        keywords={meta.keywords}
        url={`https://karseva.in/${meta.slug}`}
        schema={schema}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 mb-6" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-[#1D3557]">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#1D3557] font-semibold">{meta.navLabel} Calculator</span>
        </nav>

        <div className="max-w-3xl mb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1D3557] tracking-tight mb-3">
            {meta.h1}
          </h1>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">{meta.intro}</p>
        </div>

        {/* Switcher between all 5 dedicated calculator URLs */}
        <div className="flex flex-wrap gap-2.5 mb-8">
          {(Object.keys(CALCULATOR_PAGES) as CalculatorSlug[]).map((key) => {
            const item = CALCULATOR_PAGES[key];
            const active = key === slug;
            return (
              <Link
                key={key}
                to={`/${key}`}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold border transition-colors ${
                  active
                    ? 'bg-[#E86D24] text-white border-[#E86D24] shadow-sm'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-[#E86D24] hover:text-[#E86D24]'
                }`}
              >
                {TOOL_ICON[key]}
                <span>{item.navLabel}</span>
              </Link>
            );
          })}
        </div>

        {/* Live Calculator */}
        <div className="mb-12">
          {slug === 'income-tax-calculator' && <IncomeTaxCalculator />}
          {slug === 'gst-calculator' && <GSTCalculator />}
          {slug === 'hra-calculator' && <HRACalculator />}
          {slug === 'sip-calculator' && <SIPCalculator />}
          {slug === 'capital-gains-calculator' && <CapitalGainsCalculator />}
        </div>

        {/* Bottom CTA + FAQs + Related Guides */}
        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
            <h2 className="text-2xl font-extrabold text-[#1D3557] mb-5">Frequently Asked Questions</h2>
            <div className="space-y-5 divide-y divide-slate-100">
              {meta.faqs.map((faq, idx) => (
                <div key={faq.question} className={idx > 0 ? 'pt-5' : ''}>
                  <h3 className="font-bold text-[#1D3557] mb-1.5">{faq.question}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#1D3557] text-white rounded-2xl p-6 sm:p-8">
              <h2 className="text-xl font-extrabold mb-2">Want a CA to File It For You?</h2>
              <p className="text-sm text-slate-200 mb-5 leading-relaxed">
                Talk directly with KarSeva in Vidyadhar Nagar, Jaipur or over WhatsApp. Salaried ITR starts at ₹499 and GST registration at ₹1,499.
              </p>
              <button
                type="button"
                onClick={handleWhatsApp}
                className="w-full bg-[#FFB400] hover:bg-[#e5a200] text-[#1D3557] font-extrabold py-3 px-5 rounded-xl text-sm inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp (+919783699635)</span>
              </button>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <h2 className="text-base font-extrabold text-[#1D3557] mb-3">Related Guides</h2>
              <ul className="space-y-2.5 text-sm">
                {meta.relatedLinks.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-slate-700 hover:text-[#E86D24] font-semibold inline-flex items-center gap-1.5 transition-colors"
                    >
                      <ArrowRight className="w-3.5 h-3.5 text-[#E86D24]" />
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
