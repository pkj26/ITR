import fs from 'node:fs';
import path from 'node:path';
import { seoPagesData } from '../src/data/seoPages';
import { blogPosts } from '../src/data/blogPosts';
import { notifications } from '../src/data/notifications';
import { CALCULATOR_PAGES } from '../src/data/calculatorPages';

const SITE_URL = 'https://karseva.in';
const DIST_DIR = path.resolve(process.cwd(), 'dist');
const PUBLIC_SITEMAP = path.resolve(process.cwd(), 'public', 'sitemap.xml');
const DIST_SITEMAP = path.join(DIST_DIR, 'sitemap.xml');
const TODAY = new Date().toISOString().split('T')[0];

const LOCAL_BUSINESS_LD = {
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
};

function escapeHtml(str: string): string {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function toIsoDate(dateStr: string): string {
  const parsed = new Date(dateStr);
  if (!Number.isNaN(parsed.getTime())) {
    const yyyy = parsed.getFullYear();
    const mm = String(parsed.getMonth() + 1).padStart(2, '0');
    const dd = String(parsed.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}T10:00:00+05:30`;
  }
  return `${TODAY}T10:00:00+05:30`;
}

interface RouteEntry {
  route: string; // '' for homepage, 'gst-registration-services-jaipur', 'blog/...'
  title: string;
  description: string;
  keywords: string;
  priority: string;
  changefreq: string;
  schema: Record<string, unknown>;
  bodyHtml: string;
}

function buildHtml(template: string, entry: RouteEntry): string {
  const canonical = entry.route ? `${SITE_URL}/${entry.route}` : `${SITE_URL}/`;
  let html = template;

  // Strip existing static SEO tags injected in index.html so there are zero duplicate canonicals/titles
  html = html.replace(/\s*<title data-static-seo="true">[\s\S]*?<\/title>/i, '');
  html = html.replace(/\s*<meta data-static-seo="true"[^>]*>/gi, '');
  html = html.replace(/\s*<link data-static-seo="true"[^>]*>/gi, '');
  html = html.replace(/\s*<script data-static-seo="true" type="application\/ld\+json">[\s\S]*?<\/script>/gi, '');
  // Also drop static alternate hreflang tags tied to homepage so subpages never point hreflang to /
  html = html.replace(/\s*<link rel="alternate" href="https:\/\/karseva\.in\/"[^>]*>/gi, '');

  const headTags = [
    `    <title data-static-seo="true">${escapeHtml(entry.title)}</title>`,
    `    <meta data-static-seo="true" name="description" content="${escapeHtml(entry.description)}" />`,
    `    <meta data-static-seo="true" name="keywords" content="${escapeHtml(entry.keywords)}" />`,
    `    <meta data-static-seo="true" name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />`,
    `    <meta data-static-seo="true" name="googlebot" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />`,
    `    <meta data-static-seo="true" name="bingbot" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />`,
    `    <meta data-static-seo="true" name="geo.region" content="IN-RJ" />`,
    `    <meta data-static-seo="true" name="geo.placename" content="Jaipur" />`,
    `    <meta data-static-seo="true" name="geo.position" content="26.9602;75.7766" />`,
    `    <meta data-static-seo="true" name="ICBM" content="26.9602, 75.7766" />`,
    `    <meta data-static-seo="true" property="og:type" content="website" />`,
    `    <meta data-static-seo="true" property="og:title" content="${escapeHtml(entry.title)}" />`,
    `    <meta data-static-seo="true" property="og:description" content="${escapeHtml(entry.description)}" />`,
    `    <meta data-static-seo="true" property="og:url" content="${escapeHtml(canonical)}" />`,
    `    <meta data-static-seo="true" property="og:site_name" content="KarSeva" />`,
    `    <meta data-static-seo="true" property="og:image" content="https://karseva.in/favicon.png" />`,
    `    <meta data-static-seo="true" name="twitter:card" content="summary_large_image" />`,
    `    <meta data-static-seo="true" name="twitter:title" content="${escapeHtml(entry.title)}" />`,
    `    <meta data-static-seo="true" name="twitter:description" content="${escapeHtml(entry.description)}" />`,
    `    <meta data-static-seo="true" name="twitter:image" content="https://karseva.in/favicon.png" />`,
    `    <link data-static-seo="true" rel="canonical" href="${escapeHtml(canonical)}" />`,
    `    <link data-static-seo="true" rel="alternate" href="${escapeHtml(canonical)}" hreflang="en-in" />`,
    `    <link data-static-seo="true" rel="alternate" href="${escapeHtml(canonical)}" hreflang="x-default" />`,
    `    <script data-static-seo="true" type="application/ld+json">${JSON.stringify(LOCAL_BUSINESS_LD)}</script>`,
    `    <script data-static-seo="true" type="application/ld+json">${JSON.stringify(entry.schema)}</script>`
  ].join('\n');

  html = html.replace('</head>', `${headTags}\n  </head>`);
  html = html.replace('<div id="root"></div>', `<div id="root">${entry.bodyHtml}</div>`);
  return html;
}

function collectRoutes(): RouteEntry[] {
  const routes: RouteEntry[] = [];

  // 1. Homepage (keep index.html rich semantic fallback for non-JS crawlers)
  routes.push({
    route: '',
    title: 'KarSeva | CA in Vidyadhar Nagar Jaipur – GST, ITR & Trademark',
    description: 'Vidyadhar Nagar, Jaipur CA firm for GST registration (₹1,499), online ITR filing (₹499), company & trademark registration. Walk-in or WhatsApp +919783699635.',
    keywords: 'KarSeva, CA in Vidyadhar Nagar Jaipur, CA in Vidhyadhar Nagar, GST Registration Jaipur, Trademark Registration Jaipur, Online ITR Filing India, tax consultant near me',
    priority: '1.0',
    changefreq: 'daily',
    schema: {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "KarSeva",
      "url": "https://karseva.in/"
    },
    bodyHtml: `<main><h1>Online ITR Filing India &amp; GST Registration Jaipur</h1><p>KarSeva — Chartered Accountant firm at F51 Alankar Plaza, Central Spine, Vidyadhar Nagar, Jaipur, Rajasthan 302039, IN. Call +919783699635. Salaried ITR filing ₹499, GST Registration ₹1,499, Trademark TM-A ₹1,999 + govt fee.</p><nav><a href="/income-tax-calculator">Income Tax Calculator</a> <a href="/gst-calculator">GST Calculator</a> <a href="/gst-registration-services-jaipur">GST Registration Jaipur</a> <a href="/ca-in-vidyadhar-nagar-jaipur">CA in Vidyadhar Nagar</a> <a href="/trademark-registration-jaipur">Trademark Registration Jaipur</a> <a href="/partnership-firm-registration-online-india">Partnership Firm Registration</a> <a href="/notifications">CBDT Notifications</a> <a href="/blog">Tax Guides</a></nav></main>`
  });

  // 2. Core static pages
  const staticPages = [
    {
      route: 'pricing',
      title: 'Affordable Online ITR Filing & GST Pricing | KarSeva',
      description: 'Compare transparent pricing for CA-assisted ITR filing (from ₹499), GST registration (₹1,499), monthly GST returns & company registration.',
      h1: 'Transparent ITR Filing, GST & Business Registration Pricing',
      priority: '0.9',
      changefreq: 'weekly'
    },
    {
      route: 'about-us',
      title: 'About KarSeva | CA Firm in Vidyadhar Nagar, Jaipur',
      description: 'Meet KarSeva — Jaipur CA & tax compliance team at F51 Alankar Plaza, Vidyadhar Nagar. Serving individuals, traders & startups across India.',
      h1: 'About KarSeva: Chartered Accountant & Tax Advisory',
      priority: '0.8',
      changefreq: 'monthly'
    },
    {
      route: 'our-journey',
      title: 'Our Journey | Tax & Compliance Firm – KarSeva Jaipur',
      description: 'Learn how KarSeva helps businesses and individuals across Jaipur and India with reliable ITR filing, GST compliance & legal registrations.',
      h1: 'Our Journey at KarSeva',
      priority: '0.7',
      changefreq: 'monthly'
    },
    {
      route: 'blog',
      title: 'Expert Tax & GST Blogs: Indian Filing Guides | KarSeva',
      description: 'Read tax-saving guides, GST checklists, F&O/share trading ITR articles & startup advice written by Indian Chartered Accountants.',
      h1: 'Tax, GST & Startup Registration Guides',
      priority: '0.9',
      changefreq: 'daily'
    },
    {
      route: 'notifications',
      title: 'CBDT Notification Today, Circulars & Press Releases | KarSeva',
      description: 'Latest CBDT notifications, circulars, press releases & Income Tax portal updates for 2026 with official PDF links by KarSeva CAs.',
      h1: 'CBDT Notifications, Circulars & Income Tax Updates (2026)',
      priority: '0.9',
      changefreq: 'daily'
    },
    {
      route: 'terms-conditions',
      title: 'Terms and Conditions | KarSeva',
      description: 'Read the terms and conditions for using KarSeva online tax filing, GST registration, and advisory services.',
      h1: 'Terms and Conditions',
      priority: '0.4',
      changefreq: 'yearly'
    },
    {
      route: 'privacy-policy',
      title: 'Privacy Policy | KarSeva',
      description: 'Understand how KarSeva handles and protects your PAN, Aadhaar, and tax filing records.',
      h1: 'Privacy Policy',
      priority: '0.4',
      changefreq: 'yearly'
    },
    {
      route: 'refund-policy',
      title: 'Refund Policy | KarSeva',
      description: 'Read KarSeva cancellation and refund eligibility terms for tax filing and registration services.',
      h1: 'Refund Policy',
      priority: '0.4',
      changefreq: 'yearly'
    },
    {
      route: 'disclaimer',
      title: 'Disclaimer | KarSeva',
      description: 'Read the service disclaimer for KarSeva tax, GST, and legal compliance services.',
      h1: 'Disclaimer',
      priority: '0.4',
      changefreq: 'yearly'
    }
  ];

  for (const p of staticPages) {
    let extraHtml = '';
    if (p.route === 'blog') {
      extraHtml = `<ul>${blogPosts.map((b) => `<li><a href="/blog/${escapeHtml(b.slug)}">${escapeHtml(b.title)}</a></li>`).join('')}</ul>`;
    } else if (p.route === 'notifications') {
      extraHtml = `<ul>${notifications.map((n) => `<li><a href="/notifications/${escapeHtml(n.slug)}">${escapeHtml(n.title)}</a> (${escapeHtml(n.date)})</li>`).join('')}</ul>`;
    }
    routes.push({
      route: p.route,
      title: p.title,
      description: p.description,
      keywords: `${p.h1}, KarSeva, Jaipur CA, ITR filing, GST registration`,
      priority: p.priority,
      changefreq: p.changefreq,
      schema: {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": p.title,
        "url": `${SITE_URL}/${p.route}`,
        "description": p.description
      },
      bodyHtml: `<main><h1>${escapeHtml(p.h1)}</h1><p>${escapeHtml(p.description)}</p>${extraHtml}<p>KarSeva — F51 Alankar Plaza, Central Spine, Vidyadhar Nagar, Jaipur, Rajasthan 302039, IN. Phone: +919783699635.</p></main>`
    });
  }

  // 3. Dedicated Calculator Pages (Tax2win-competitive standalone URLs)
  for (const calc of Object.values(CALCULATOR_PAGES)) {
    routes.push({
      route: calc.slug,
      title: calc.metaTitle,
      description: calc.metaDescription,
      keywords: calc.keywords,
      priority: '0.9',
      changefreq: 'weekly',
      schema: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebApplication",
            "name": calc.h1,
            "url": `${SITE_URL}/${calc.slug}`,
            "applicationCategory": "FinanceApplication",
            "operatingSystem": "All",
            "description": calc.metaDescription,
            "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" }
          },
          {
            "@type": "FAQPage",
            "mainEntity": calc.faqs.map((f) => ({
              "@type": "Question",
              "name": f.question,
              "acceptedAnswer": { "@type": "Answer", "text": f.answer }
            }))
          }
        ]
      },
      bodyHtml: `<main><h1>${escapeHtml(calc.h1)}</h1><p>${escapeHtml(calc.intro)}</p>${calc.faqs.map((f) => `<h2>${escapeHtml(f.question)}</h2><p>${escapeHtml(f.answer)}</p>`).join('')}</main>`
    });
  }

  // 4. All SEO Landing Pages (50+ Jaipur & Pan-India pages)
  for (const page of Object.values(seoPagesData)) {
    const isLocal = page.slug.includes('jaipur') || page.slug.includes('vidyadhar') || page.slug.includes('mansarovar');
    routes.push({
      route: page.slug,
      title: page.metaTitle,
      description: page.metaDescription,
      keywords: `${page.pageTitle}, KarSeva, GST registration, ITR filing, Jaipur CA`,
      priority: isLocal ? '0.9' : '0.8',
      changefreq: 'weekly',
      schema: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": `${SITE_URL}/` },
              { "@type": "ListItem", "position": 2, "name": page.pageTitle, "item": `${SITE_URL}/${page.slug}` }
            ]
          },
          {
            "@type": "Service",
            "name": page.pageTitle,
            "description": page.metaDescription,
            "provider": { "@type": "Organization", "name": "KarSeva", "url": SITE_URL },
            "areaServed": [{ "@type": "City", "name": "Jaipur" }, { "@type": "Country", "name": "India" }]
          },
          {
            "@type": "FAQPage",
            "mainEntity": page.faqs.map((f) => ({
              "@type": "Question",
              "name": f.question,
              "acceptedAnswer": { "@type": "Answer", "text": f.answer }
            }))
          }
        ]
      },
      bodyHtml: `<main><h1>${escapeHtml(page.pageTitle)}</h1><p>${escapeHtml(page.introduction)}</p>${page.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}<h2>${escapeHtml(page.bulletTitle)}</h2><ul>${page.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>${page.faqs.map((f) => `<h3>${escapeHtml(f.question)}</h3><p>${escapeHtml(f.answer)}</p>`).join('')}<p>Contact KarSeva: F51 Alankar Plaza, Central Spine, Vidyadhar Nagar, Jaipur, Rajasthan 302039, IN. Phone: +919783699635.</p></main>`
    });
  }

  // 5. All Blog Posts
  for (const post of blogPosts) {
    routes.push({
      route: `blog/${post.slug}`,
      title: post.metaTitle,
      description: post.metaDescription,
      keywords: post.keywords,
      priority: '0.85',
      changefreq: 'weekly',
      schema: {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "mainEntityOfPage": { "@type": "WebPage", "@id": `${SITE_URL}/blog/${post.slug}` },
        "headline": post.title,
        "description": post.metaDescription,
        "datePublished": toIsoDate(post.publishDate),
        "author": { "@type": "Person", "name": post.author },
        "publisher": {
          "@type": "Organization",
          "name": "KarSeva",
          "logo": { "@type": "ImageObject", "url": `${SITE_URL}/favicon.png` }
        }
      },
      bodyHtml: `<main><article><h1>${escapeHtml(post.title)}</h1><p>${escapeHtml(post.excerpt)}</p>${post.sections.map((s) => {
        if (s.type === 'h2') return `<h2>${escapeHtml(Array.isArray(s.text) ? s.text.join(' ') : s.text)}</h2>`;
        if (s.type === 'h3') return `<h3>${escapeHtml(Array.isArray(s.text) ? s.text.join(' ') : s.text)}</h3>`;
        if (s.type === 'list' && Array.isArray(s.text)) return `<ul>${s.text.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`;
        return `<p>${escapeHtml(Array.isArray(s.text) ? s.text.join(' ') : s.text)}</p>`;
      }).join('')}</article></main>`
    });
  }

  // 6. All CBDT Notifications
  for (const n of notifications) {
    routes.push({
      route: `notifications/${n.slug}`,
      title: `${n.title} | KarSeva`,
      description: n.description,
      keywords: `${n.title}, CBDT notification, Income Tax updates India, KarSeva`,
      priority: '0.85',
      changefreq: 'weekly',
      schema: {
        "@context": "https://schema.org",
        "@type": "NewsArticle",
        "mainEntityOfPage": { "@type": "WebPage", "@id": `${SITE_URL}/notifications/${n.slug}` },
        "headline": n.title,
        "description": n.description,
        "datePublished": toIsoDate(n.date),
        "publisher": {
          "@type": "Organization",
          "name": "KarSeva",
          "logo": { "@type": "ImageObject", "url": `${SITE_URL}/favicon.png` }
        }
      },
      bodyHtml: `<main><article><h1>${escapeHtml(n.title)}</h1><p>${escapeHtml(n.date)}</p><p>${escapeHtml(n.intro)}</p>${n.sections.map((s) => `<h2>${escapeHtml(s.title)}</h2><p>${escapeHtml(s.content)}</p>`).join('')}</article></main>`
    });
  }

  return routes;
}

function generateSitemap(routes: RouteEntry[]): string {
  const urls = routes
    .filter((r) => !['terms-conditions', 'privacy-policy', 'refund-policy', 'disclaimer'].includes(r.route))
    .map((r) => {
      const loc = r.route ? `${SITE_URL}/${r.route}` : `${SITE_URL}/`;
      return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority}</priority>\n  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

function main() {
  const baseHtmlPath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(baseHtmlPath)) {
    console.error('dist/index.html not found — run vite build first.');
    process.exit(1);
  }

  const template = fs.readFileSync(baseHtmlPath, 'utf8');
  const routes = collectRoutes();

  for (const entry of routes) {
    const outHtml = buildHtml(template, entry);
    if (!entry.route) {
      fs.writeFileSync(baseHtmlPath, outHtml, 'utf8');
    } else {
      const outDir = path.join(DIST_DIR, entry.route);
      fs.mkdirSync(outDir, { recursive: true });
      fs.writeFileSync(path.join(outDir, 'index.html'), outHtml, 'utf8');
    }
  }

  const sitemapXml = generateSitemap(routes);
  fs.writeFileSync(DIST_SITEMAP, sitemapXml, 'utf8');
  fs.writeFileSync(PUBLIC_SITEMAP, sitemapXml, 'utf8');

  console.log(`Prerendered ${routes.length} static HTML routes and updated sitemap.xml.`);
}

main();
