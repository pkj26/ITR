export type CalculatorSlug =
  | 'income-tax-calculator'
  | 'gst-calculator'
  | 'hra-calculator'
  | 'sip-calculator'
  | 'capital-gains-calculator';

export interface CalculatorMeta {
  slug: CalculatorSlug;
  navLabel: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  intro: string;
  faqs: { question: string; answer: string }[];
  relatedLinks: { label: string; to: string }[];
}

export const CALCULATOR_PAGES: Record<CalculatorSlug, CalculatorMeta> = {
  'income-tax-calculator': {
    slug: 'income-tax-calculator',
    navLabel: 'Income Tax',
    h1: 'Income Tax Calculator FY 2025-26 (AY 2026-27) – New vs Old Regime',
    metaTitle: 'Income Tax Calculator FY 2025-26 (AY 2026-27) | KarSeva',
    metaDescription: 'Free Income Tax Calculator for FY 2025-26 & AY 2026-27. Compare New vs Old Tax Regime instantly with ₹75,000 standard deduction & Section 87A rebate.',
    keywords: 'income tax calculator FY 2025-26, AY 2026-27 tax calculator, new vs old tax regime calculator India, tax calculator online India, KarSeva',
    intro: 'Compare your exact tax liability under the New Tax Regime and Old Tax Regime for FY 2025-26 (AY 2026-27), including standard deduction, Section 87A rebate, and 4% health & education cess.',
    faqs: [
      {
        question: 'Which tax regime is better for FY 2025-26 (AY 2026-27)?',
        answer: 'The New Tax Regime is the default option and benefits most taxpayers without heavy deductions (especially with the ₹75,000 standard deduction and rebate). The Old Regime may save more if you claim substantial HRA, home loan interest, 80C, 80D, and NPS deductions.'
      },
      {
        question: 'Is this Income Tax Calculator free to use?',
        answer: 'Yes, it is 100% free and updated for Indian tax slabs. Once you know your regime, KarSeva CAs can file your salaried ITR starting at ₹499.'
      }
    ],
    relatedLinks: [
      { label: 'Salaried ITR Filing (₹499)', to: '/income-tax-filing-for-salaried-employees-online-india' },
      { label: 'Tax Saving Beyond 80C', to: '/blog/tax-saving-deductions-beyond-80c-india' },
      { label: 'ITR Filing Charges in India', to: '/blog/itr-filing-charges-india' }
    ]
  },
  'gst-calculator': {
    slug: 'gst-calculator',
    navLabel: 'GST',
    h1: 'GST Calculator Online – Inclusive & Exclusive (CGST, SGST, IGST)',
    metaTitle: 'GST Calculator Online India (5%, 12%, 18%, 28%) | KarSeva',
    metaDescription: 'Free online GST Calculator to calculate GST Inclusive & Exclusive amounts with instant CGST, SGST & IGST split for 5%, 12%, 18% and 28% slabs.',
    keywords: 'GST calculator online India, CGST SGST IGST calculator, inclusive exclusive GST calculator, GST late fee calculator, KarSeva',
    intro: 'Instantly calculate net price, GST amount, and gross invoice total for any Indian GST slab (5%, 12%, 18%, or 28%) with clear CGST/SGST intra-state or IGST inter-state breakdown.',
    faqs: [
      {
        question: 'What is the formula for GST Exclusive vs GST Inclusive?',
        answer: 'For GST Exclusive: GST = (Base Amount × Rate) / 100. For GST Inclusive: GST = Total Amount − [Total Amount × 100 / (100 + Rate)].'
      },
      {
        question: 'When is CGST + SGST applied instead of IGST?',
        answer: 'CGST and SGST apply equally (half each) on intra-state sales within the same state such as Rajasthan. IGST applies on inter-state sales and exports.'
      }
    ],
    relatedLinks: [
      { label: 'GST Registration Jaipur (₹1,499)', to: '/gst-registration-services-jaipur' },
      { label: 'GST Late Fee Calculator & Rules', to: '/gst-late-fee-calculator-india' },
      { label: 'Monthly GST Return Filing', to: '/gst-return-filing-jaipur' }
    ]
  },
  'hra-calculator': {
    slug: 'hra-calculator',
    navLabel: 'HRA',
    h1: 'HRA Exemption Calculator (Section 10(13A)) – Metro & Non-Metro',
    metaTitle: 'HRA Exemption Calculator Online (Section 10(13A)) | KarSeva',
    metaDescription: 'Calculate your exact HRA tax exemption under Section 10(13A) using the 3-rule formula for Metro (50%) and Non-Metro (40%) cities like Jaipur.',
    keywords: 'HRA calculator India, Section 10(13A) HRA exemption, non-metro HRA calculator Jaipur, salaried tax saving calculator, KarSeva',
    intro: 'Find out how much of your House Rent Allowance (HRA) is tax-exempt under the Old Tax Regime using the exact 3-rule Income Tax formula under Section 10(13A).',
    faqs: [
      {
        question: 'Is Jaipur considered Metro or Non-Metro for HRA exemption?',
        answer: 'Under current Income Tax rules, Jaipur is treated as a Non-Metro city, so the 40% of Basic Salary (+ DA) limit applies. Delhi, Mumbai, Kolkata, and Chennai qualify for 50%.'
      },
      {
        question: 'Do I need my landlord PAN card to claim HRA?',
        answer: 'Yes, if your annual rent exceeds ₹1,00,000 (₹8,333 per month), you must quote your landlord’s PAN card along with rent receipts or a rent agreement.'
      }
    ],
    relatedLinks: [
      { label: 'ITR Filing for Salaried Staff', to: '/income-tax-filing-for-salaried-employees-online-india' },
      { label: 'Check ITR Refund Status', to: '/how-to-check-itr-refund-status-online' },
      { label: 'Income Tax Calculator', to: '/income-tax-calculator' }
    ]
  },
  'sip-calculator': {
    slug: 'sip-calculator',
    navLabel: 'SIP',
    h1: 'SIP Calculator with Annual Step-Up – Mutual Fund Wealth Estimator',
    metaTitle: 'SIP Calculator Online India (with Step-Up) | KarSeva',
    metaDescription: 'Calculate mutual fund SIP returns and step-up wealth growth in India. Estimate invested amount, estimated returns & total maturity value instantly.',
    keywords: 'SIP calculator India, step up SIP calculator, mutual fund return calculator, wealth estimator India, KarSeva',
    intro: 'Plan long-term mutual fund investments with compound growth and optional annual step-up percentage to estimate your future corpus.',
    faqs: [
      {
        question: 'How are equity mutual fund SIP returns taxed in India?',
        answer: 'Units held for more than 12 months attract LTCG tax at 12.5% on gains above ₹1.25 lakh per financial year. Units sold within 12 months attract STCG tax at 20%.'
      },
      {
        question: 'What is a Step-Up SIP?',
        answer: 'A Step-Up SIP increases your monthly investment by a fixed percentage each year (e.g. 10%), helping your wealth grow faster alongside salary increments.'
      }
    ],
    relatedLinks: [
      { label: 'Capital Gains Tax Calculator', to: '/capital-gains-calculator' },
      { label: 'ITR for Share Trading & Stocks', to: '/blog/how-to-file-itr-for-stock-market-income' },
      { label: 'Tax Saving Beyond 80C', to: '/blog/tax-saving-deductions-beyond-80c-india' }
    ]
  },
  'capital-gains-calculator': {
    slug: 'capital-gains-calculator',
    navLabel: 'Capital Gains',
    h1: 'Capital Gains Tax Calculator India (12.5% LTCG & 20% STCG)',
    metaTitle: 'Capital Gains Tax Calculator (LTCG 12.5% / STCG 20%) | KarSeva',
    metaDescription: 'Calculate Short-Term (20% STCG) and Long-Term (12.5% LTCG) capital gains tax on stocks & mutual funds in India with ₹1.25 lakh exemption.',
    keywords: 'capital gains tax calculator India, LTCG 12.5 calculator, STCG 20 calculator, share market tax calculator, KarSeva',
    intro: 'Estimate your capital gains tax on listed equity shares and equity mutual funds using the current 12.5% LTCG (above ₹1.25 lakh exemption) and 20% STCG rates.',
    faqs: [
      {
        question: 'What is the ₹1.25 lakh exemption on LTCG?',
        answer: 'Long-term capital gains from listed equity shares and equity-oriented mutual funds up to ₹1.25 lakh per financial year are tax-exempt; gains above that are taxed at 12.5% plus cess.'
      },
      {
        question: 'Can F&O trading losses be adjusted against capital gains?',
        answer: 'No, F&O income or loss is treated as non-speculative business income and must be reported in ITR-3. Use our CA desk if you have both share capital gains and F&O trades.'
      }
    ],
    relatedLinks: [
      { label: 'F&O Loss in ITR Guide', to: '/blog/itr-filing-for-fo-trading-losses' },
      { label: 'ITR for Capital Gains from Shares', to: '/blog/itr-for-capital-gains-from-shares' },
      { label: 'Income Tax Calculator', to: '/income-tax-calculator' }
    ]
  }
};
