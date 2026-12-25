import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { seoPagesData, SEOPage } from '../data/seoPages';
import SEO from '../components/SEO';
import { ChevronRight, Phone, CheckCircle2, MessageSquare, ArrowRight, MapPin, Mail, Calendar } from 'lucide-react';

export default function SEOLandingPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  // If no slug or slug is not in our SEO records, fall back to rendering Home
  const pageData = slug ? seoPagesData[slug] : null;

  useEffect(() => {
    // Scroll to top on slug change
    window.scrollTo({ top: 0, behavior: 'instant' as any });
  }, [slug]);

  if (!pageData) {
    return (
      <main className="flex-grow bg-slate-50 py-20 text-center">
        <SEO
          title="Page Not Found | KarSeva"
          description="The requested page could not be found. Browse KarSeva tax, GST, and ITR services in Jaipur and India."
          url={`https://karseva.in/${slug || ''}`}
          noindex={true}
        />
        <div className="max-w-lg mx-auto px-4">
          <h1 className="text-3xl font-extrabold text-[#1D3557] mb-3">Page Not Found</h1>
          <p className="text-slate-600 mb-6">
            The service page you requested does not exist or may have moved.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/" className="bg-[#1D3557] text-white px-5 py-2.5 rounded-xl font-bold text-sm">Go Home</Link>
            <Link to="/gst-registration-services-jaipur" className="bg-white border border-slate-300 text-[#1D3557] px-5 py-2.5 rounded-xl font-bold text-sm">GST Registration Jaipur</Link>
            <Link to="/income-tax-calculator" className="bg-white border border-slate-300 text-[#1D3557] px-5 py-2.5 rounded-xl font-bold text-sm">Income Tax Calculator</Link>
          </div>
        </div>
      </main>
    );
  }

  // Generate unified Service, FAQPage, BreadcrumbList, and LocalBusiness schema in Google's preferred @graph format
  const combinedSchema = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": `https://karseva.in/${pageData.slug}#breadcrumb`,
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://karseva.in/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": pageData.pageTitle,
            "item": `https://karseva.in/${pageData.slug}`
          }
        ]
      },
      {
        "@type": "Service",
        "@id": `https://karseva.in/${pageData.slug}#service`,
        "name": pageData.pageTitle,
        "description": pageData.metaDescription,
        "provider": {
          "@type": "Organization",
          "name": "KarSeva India",
          "url": "https://karseva.in",
          "logo": "https://karseva.in/favicon.png"
        },
        "areaServed": [
          {
            "@type": "City",
            "name": "Jaipur"
          },
          {
            "@type": "Country",
            "name": "India"
          }
        ],
        "category": pageData.pageTitle.toLowerCase().includes("gst") 
          ? "Tax Compliance & GST" 
          : pageData.pageTitle.toLowerCase().includes("company") || pageData.pageTitle.toLowerCase().includes("registration")
          ? "Business Incorporation" 
          : "Tax Consultation & ITR"
      },
      {
        "@type": "FAQPage",
        "@id": `https://karseva.in/${pageData.slug}#faq`,
        "mainEntity": pageData.faqs.map(faq => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer
          }
        }))
      }
    ]
  });

  // Dynamic organic interlinking: Get 6 other related SEO pages
  const allKeys = Object.keys(seoPagesData);
  const currentIndex = allKeys.indexOf(pageData.slug);
  const relatedPages: SEOPage[] = [];
  
  for (let i = 1; i <= 6; i++) {
    const nextIndex = (currentIndex + i) % allKeys.length;
    const key = allKeys[nextIndex];
    if (key && key !== pageData.slug) {
      relatedPages.push(seoPagesData[key]);
    }
  }

  const handleWhatsAppRedirect = (serviceName: string) => {
    const text = `Hello KarSeva! I am interested in your "${serviceName}" services. Please share the details and required documents to get started.`;
    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/919783699635?text=${encodedText}`, '_blank');
  };

  return (
    <main className="flex-grow bg-slate-50 min-h-screen">
      {/* Dynamic SEO Tags */}
      <SEO 
        title={pageData.metaTitle}
        description={pageData.metaDescription}
        keywords={`${pageData.pageTitle}, KarSeva, tax consultant, GST registration, ITR filing, business registration`}
        url={`https://karseva.in/${pageData.slug}`}
        schema={combinedSchema}
      />

      {/* Hero Banner Area */}
      <div className="bg-[#0F2537] text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-xs sm:text-sm text-slate-300 mb-6" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[#E8891A] font-semibold">{pageData.pageTitle}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight mb-4 text-white">
                {pageData.pageTitle}
              </h1>
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-3xl">
                {pageData.introduction}
              </p>
            </div>

            <div className="lg:col-span-4 bg-white/10 p-6 rounded-2xl border border-white/15">
              <h3 className="text-xl font-bold text-white mb-2">Need CA Assistance?</h3>
              <p className="text-xs sm:text-sm text-slate-300 mb-5">
                Speak directly with our Chartered Accountant team at Vidyadhar Nagar, Jaipur.
              </p>
              <div className="flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => handleWhatsAppRedirect(pageData.pageTitle)}
                  className="bg-[#E86D24] hover:bg-[#D45E18] text-white py-3 px-4 rounded-xl font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer text-sm"
                >
                  <MessageSquare className="w-4 h-4" /> Chat on WhatsApp
                </button>
                <a
                  href="tel:+919783699635"
                  className="bg-white/10 hover:bg-white/20 border border-white/20 text-white py-3 px-4 rounded-xl font-bold transition-colors flex items-center justify-center gap-2 text-sm"
                >
                  <Phone className="w-4 h-4" /> Call +919783699635
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content & Sidebar Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Body Content */}
          <article className="lg:col-span-8 bg-white p-6 sm:p-10 rounded-2xl border border-slate-200/80">
            <div className="prose prose-slate max-w-none">
              {pageData.paragraphs.map((p, idx) => (
                <p key={idx} className="text-slate-700 text-base sm:text-lg leading-relaxed mb-6">
                  {p}
                </p>
              ))}

              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F2537] mt-8 mb-5 pb-2 border-b border-slate-200">
                {pageData.bulletTitle}
              </h2>
              <ul className="space-y-3 mb-10 pl-0 list-none">
                {pageData.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-slate-700 text-sm sm:text-base">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {/* Local Jaipur & Rajasthan Coverage Area */}
              <div className="mt-8 mb-8 p-6 bg-[#FFF8F3] rounded-2xl border border-orange-200/70">
                <h3 className="font-bold text-[#0F2537] text-base mb-2 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#E86D24]" />
                  Jaipur &amp; Rajasthan Areas Served
                </h3>
                <p className="text-sm text-slate-600 mb-3 leading-relaxed">
                  Visit our Vidyadhar Nagar (Vidhyadhar Nagar) office or request doorstep pickup &amp; online filing across:
                </p>
                <p className="text-xs sm:text-sm font-medium text-slate-700 leading-relaxed">
                  Vidyadhar Nagar (302039) · VKIA &amp; Sikar Road (302013) · Murlipura (302039) · Shastri Nagar (302016) · Ambabari (302039) · Vaishali Nagar (302021) · Mansarovar (302020) · Malviya Nagar (302017) · C-Scheme &amp; Civil Lines (302001) · Raja Park (302004) · Jhotwara (302012) · Sitapura Industrial Area (302022) · Tonk Road &amp; Pratap Nagar (302033) · Ajmer Road (302026)
                </p>
              </div>

              {/* FAQ Section */}
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F2537] mt-10 mb-5 pb-2 border-b border-slate-200">
                Frequently Asked Questions
              </h2>
              <div className="divide-y divide-slate-200 border border-slate-200 rounded-2xl mb-8 bg-white">
                {pageData.faqs.map((faq, idx) => (
                  <div key={idx} className="p-5 sm:p-6">
                    <h3 className="font-bold text-[#0F2537] text-base sm:text-lg">
                      {faq.question}
                    </h3>
                    <p className="mt-2 text-slate-600 text-sm sm:text-base leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct CTA Panel */}
            <div className="mt-10 bg-[#0F2537] p-6 sm:p-8 rounded-2xl text-white flex flex-col sm:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="text-xl font-extrabold text-white">Get Started in Minutes</h3>
                <p className="text-sm text-slate-300 mt-1">
                  Direct CA support from our Vidyadhar Nagar, Jaipur desk.
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleWhatsAppRedirect(pageData.pageTitle)}
                className="bg-[#E86D24] hover:bg-[#D45E18] text-white font-bold px-6 py-3 rounded-xl text-sm transition-colors shrink-0 flex items-center gap-2 cursor-pointer w-full sm:w-auto justify-center whitespace-nowrap"
              >
                Get Online Assistance <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            {/* Exact Business NAP Card */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80">
              <h3 className="text-lg font-extrabold text-[#0F2537] mb-4 pb-2 border-b border-slate-100">
                Local CA Office
              </h3>
              <div className="space-y-4 text-slate-600 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#E86D24] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#0F2537] block font-bold">KarSeva</strong>
                    F51 Alankar Plaza, Central Spine, Vidyadhar Nagar,<br />
                    Jaipur, Rajasthan 302039, IN
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#E86D24] shrink-0" />
                  <a href="tel:+919783699635" className="hover:text-[#E86D24] transition-colors font-semibold text-[#0F2537]">
                    +919783699635
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#E86D24] shrink-0" />
                  <a href="mailto:Karsevaa2026@gmail.com" className="hover:text-[#E86D24] transition-colors text-slate-800 truncate">
                    Karsevaa2026@gmail.com
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-[#E86D24] shrink-0" />
                  <span className="tabular-nums">Mo-Sa 10:00-19:00</span>
                </div>
              </div>
            </div>

            {/* Related Services */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80">
              <h3 className="text-lg font-extrabold text-[#0F2537] mb-4 pb-2 border-b border-slate-100">
                Related Tax Services
              </h3>
              <ul className="space-y-3 list-none pl-0">
                {relatedPages.map((page, idx) => (
                  <li key={idx} className="p-0">
                    <Link
                      to={`/${page.slug}`}
                      className="group flex items-center justify-between text-slate-700 hover:text-[#E86D24] font-medium text-sm transition-colors"
                    >
                      <span className="truncate pr-2">{page.pageTitle}</span>
                      <ChevronRight className="w-4 h-4 text-slate-400 shrink-0 group-hover:text-[#E86D24] transition-colors" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links */}
            <div className="bg-[#FFF8F3] border border-orange-200/70 p-6 rounded-2xl">
              <h4 className="text-[#0F2537] font-extrabold mb-2 text-base">Transparent Pricing</h4>
              <p className="text-xs sm:text-sm text-slate-600 mb-4">
                Compare exact professional fees for GST, ITR, trademark, and company setup.
              </p>
              <div className="flex flex-wrap gap-2.5">
                <Link
                  to="/pricing"
                  className="bg-[#E86D24] hover:bg-[#D45E18] text-white font-bold text-xs px-4 py-2 rounded-lg transition-colors"
                >
                  View Pricing
                </Link>
                <Link
                  to="/about-us"
                  className="bg-white hover:bg-orange-50 border border-orange-200 text-[#0F2537] font-bold text-xs px-4 py-2 rounded-lg transition-colors"
                >
                  About KarSeva
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
