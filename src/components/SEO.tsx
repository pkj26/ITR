import React, { useLayoutEffect } from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  url?: string;
  schema?: string;
  noindex?: boolean;
}

export default function SEO({
  title = "KarSeva | CA in Vidyadhar Nagar Jaipur – GST, ITR & Trademark",
  description = "Vidyadhar Nagar, Jaipur CA firm for GST registration (₹1,499), online ITR filing (₹499), company & trademark registration. Walk-in or WhatsApp +919783699635.",
  keywords = "KarSeva, CA in Vidyadhar Nagar Jaipur, CA in Vidhyadhar Nagar, GST Registration Jaipur, GST office Vidyadhar Nagar Jaipur, Trademark Registration Jaipur, Online ITR Filing India, GST return filing Jaipur, company registration Jaipur, tax consultant near me",
  url = "https://karseva.in/",
  schema,
  noindex = false
}: SEOProps) {
  useLayoutEffect(() => {
    const staticTags = document.head.querySelectorAll('[data-static-seo="true"]');
    staticTags.forEach((tag) => tag.remove());
  }, []);

  const localBusinessSchema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "AccountingService"],
    "name": "KarSeva",
    "url": "https://karseva.in",
    "telephone": "+919783699635",
    "email": "Karsevaa2026@gmail.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "F51 Alankar Plaza, Central Spine, Vidyadhar Nagar",
      "addressLocality": "Jaipur",
      "addressRegion": "Rajasthan",
      "postalCode": "302039",
      "addressCountry": "IN"
    },
    "openingHours": "Mo-Sa 10:00-19:00",
    "areaServed": "IN"
  });

  const defaultSchema = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://karseva.in/#organization",
        "name": "KarSeva",
        "url": "https://karseva.in",
        "logo": {
          "@type": "ImageObject",
          "url": "https://karseva.in/favicon.png",
          "caption": "KarSeva Logo"
        },
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+919783699635",
          "contactType": "customer support",
          "areaServed": "IN",
          "availableLanguage": ["English", "Hindi"]
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://karseva.in/#website",
        "url": "https://karseva.in",
        "name": "KarSeva",
        "description": "KarSeva is a Jaipur-based Chartered Accountant & tax compliance firm in Vidyadhar Nagar offering GST registration, ITR filing, trademark registration, and company incorporation.",
        "publisher": {
          "@id": "https://karseva.in/#organization"
        },
        "potentialAction": {
          "@type": "SearchAction",
          "target": "https://karseva.in/pricing?q={search_term_string}",
          "query-input": "required name=search_term_string"
        }
      },
      {
        "@type": "FAQPage",
        "@id": "https://karseva.in/#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What is KarSeva?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "KarSeva is a Chartered Accountant and tax compliance firm headquartered at F51 Alankar Plaza, Central Spine, Vidyadhar Nagar, Jaipur (302039). We help businesses and individuals across Jaipur and India with GST registration, online ITR filing, trademark registration, company incorporation, and tax notice replies."
            }
          },
          {
            "@type": "Question",
            "name": "Which ITR form should I file if I have rental and coaching income?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "If you earn tuition/coaching income (business or profession) along with rental income from house property, you generally need to file ITR-4 (if opting for presumptive taxation u/s 44AD/44ADA with income up to ₹50 lakh and only one house property) or ITR-3 (if maintaining regular books of accounts, having more than one house property, capital gains, or turnover above presumptive limits)."
            }
          },
          {
            "@type": "Question",
            "name": "How much does trademark registration cost in Jaipur with KarSeva?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Trademark application filing (Form TM-A) with KarSeva starts at ₹1,999 professional fee plus government fees (₹4,500 for individuals, MSMEs, and startups with Udyam registration, or ₹9,000 for other entities). You can start using the ™ symbol right after filing."
            }
          },
          {
            "@type": "Question",
            "name": "How do I get GST registration for my online business or Jaipur shop?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "GST registration is mandatory for selling on Amazon, Flipkart, or Meesho regardless of turnover, and for intra-state goods businesses crossing ₹40 lakh (₹20 lakh for services). KarSeva handles PAN/Aadhaar verification, address proof, and REG-01 filing from Vidyadhar Nagar, Jaipur for ₹1,499 with typical approval in 3 to 7 working days."
            }
          },
          {
            "@type": "Question",
            "name": "Where is KarSeva's office near the GST office in Vidyadhar Nagar, Jaipur?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "KarSeva is located at F51 Alankar Plaza, Central Spine, Vidyadhar Nagar, Jaipur, Rajasthan 302039, open Monday to Saturday from 10:00 to 19:00. You can walk in for in-person GST, ITR, or notice support or call +919783699635."
            }
          }
        ]
      }
    ]
  });

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <link rel="canonical" href={url} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:site_name" content="KarSeva" />
      <meta property="og:image" content="https://karseva.in/favicon.png" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content="https://karseva.in/favicon.png" />

      {/* Additional SEO Meta Tags */}
      <meta name="robots" content={noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"} />
      <meta name="googlebot" content={noindex ? "noindex, follow" : "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"} />
      <meta name="bingbot" content={noindex ? "noindex, follow" : "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"} />
      <meta name="rating" content="general" />
      <meta name="distribution" content="global" />
      <meta name="geo.region" content="IN-RJ" />
      <meta name="geo.placename" content="Jaipur" />
      <meta name="geo.position" content="26.9602;75.7766" />
      <meta name="ICBM" content="26.9602, 75.7766" />

      <script type="application/ld+json">
        {localBusinessSchema}
      </script>
      <script type="application/ld+json">
        {schema || defaultSchema}
      </script>
    </Helmet>
  );
}
