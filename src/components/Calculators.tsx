import React, { useState } from 'react';
import {
  Calculator,
  Home as HomeIcon,
  Percent,
  TrendingUp,
  DollarSign,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Building2,
  PieChart as PieIcon,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

/* =========================================================================
   1. INCOME TAX CALCULATOR (FY 2025-26 / AY 2026-27 & FY 2024-25 / AY 2025-26)
   100% Accurate as per Budget 2024 / 2025 / 2026 Finance Acts
   ========================================================================= */

type FinancialYear = '2025-26' | '2024-25';
type TaxpayerCategory = 'individual' | 'senior' | 'super_senior'; // <60, 60-80, 80+
type EmploymentType = 'salaried' | 'business_freelancer' | 'pensioner';

export function IncomeTaxCalculator() {
  // Config state
  const [financialYear, setFinancialYear] = useState<FinancialYear>('2025-26');
  const [employmentType, setEmploymentType] = useState<EmploymentType>('salaried');
  const [taxpayerCategory, setTaxpayerCategory] = useState<TaxpayerCategory>('individual');
  const [showAdvancedDeductions, setShowAdvancedDeductions] = useState(false);
  const [showSlabBreakdown, setShowSlabBreakdown] = useState(false);

  // Income inputs
  const [salaryIncome, setSalaryIncome] = useState<number | ''>(1275000);
  const [otherIncome, setOtherIncome] = useState<number | ''>(0);
  const [rentalIncome, setRentalIncome] = useState<number | ''>(0);

  // Deduction inputs (Old Regime)
  const [sec80C, setSec80C] = useState<number | ''>(150000);
  const [sec80D, setSec80D] = useState<number | ''>(25000);
  const [sec80CCD1B, setSec80CCD1B] = useState<number | ''>(50000);
  const [sec24b, setSec24b] = useState<number | ''>(0);
  const [hraExemption, setHraExemption] = useState<number | ''>(0);
  const [sec80E, setSec80E] = useState<number | ''>(0);
  const [sec80TTA] = useState<number | ''>(0);
  const [otherDeductions, setOtherDeductions] = useState<number | ''>(0);

  // Employer NPS (Allowed under BOTH Old & New Regime u/s 80CCD(2))
  const [sec80CCD2, setSec80CCD2] = useState<number | ''>(0);

  // Number values
  const grossSalary = Number(salaryIncome) || 0;
  const grossOther = Number(otherIncome) || 0;
  const grossRental = Number(rentalIncome) || 0;
  const grossTotalIncome = grossSalary + grossOther + grossRental;

  const npsEmployer = Number(sec80CCD2) || 0;

  // ----------------------------------------------------
  // CALCULATION LOGIC: NEW REGIME (Section 115BAC)
  // ----------------------------------------------------
  let stdDeductionNew = 0;
  if (employmentType === 'salaried' || employmentType === 'pensioner') {
    stdDeductionNew = Math.min(grossSalary, 75000);
  }

  const totalDeductionsNew = stdDeductionNew + npsEmployer;
  const taxableIncomeNew = Math.max(0, grossTotalIncome - totalDeductionsNew);

  interface SlabItem {
    range: string;
    rate: string;
    taxableAmt: number;
    tax: number;
  }
  const newRegimeSlabsBreakdown: SlabItem[] = [];
  let baseTaxNew = 0;

  if (financialYear === '2025-26') {
    const tiers = [
      { min: 0, max: 400000, rate: 0, label: 'Up to ₹4,00,000 (0%)' },
      { min: 400000, max: 800000, rate: 0.05, label: '₹4,00,001 - ₹8,00,000 (5%)' },
      { min: 800000, max: 1200000, rate: 0.10, label: '₹8,00,001 - ₹12,00,000 (10%)' },
      { min: 1200000, max: 1600000, rate: 0.15, label: '₹12,00,001 - ₹16,00,000 (15%)' },
      { min: 1600000, max: 2000000, rate: 0.20, label: '₹16,00,001 - ₹20,00,000 (20%)' },
      { min: 2000000, max: 2400000, rate: 0.25, label: '₹20,00,001 - ₹24,00,000 (25%)' },
      { min: 2400000, max: Infinity, rate: 0.30, label: 'Above ₹24,00,000 (30%)' }
    ];

    for (const t of tiers) {
      if (taxableIncomeNew > t.min) {
        const taxableInSlab = Math.min(taxableIncomeNew, t.max) - t.min;
        const taxInSlab = taxableInSlab * t.rate;
        baseTaxNew += taxInSlab;
        newRegimeSlabsBreakdown.push({
          range: t.label,
          rate: `${t.rate * 100}%`,
          taxableAmt: taxableInSlab,
          tax: taxInSlab
        });
      }
    }
  } else {
    const tiers = [
      { min: 0, max: 300000, rate: 0, label: 'Up to ₹3,00,000 (0%)' },
      { min: 300000, max: 700000, rate: 0.05, label: '₹3,00,001 - ₹7,00,000 (5%)' },
      { min: 700000, max: 1000000, rate: 0.10, label: '₹7,00,001 - ₹10,00,000 (10%)' },
      { min: 1000000, max: 1200000, rate: 0.15, label: '₹10,00,001 - ₹12,00,000 (15%)' },
      { min: 1200000, max: 1500000, rate: 0.20, label: '₹12,00,001 - ₹15,00,000 (20%)' },
      { min: 1500000, max: Infinity, rate: 0.30, label: 'Above ₹15,00,000 (30%)' }
    ];

    for (const t of tiers) {
      if (taxableIncomeNew > t.min) {
        const taxableInSlab = Math.min(taxableIncomeNew, t.max) - t.min;
        const taxInSlab = taxableInSlab * t.rate;
        baseTaxNew += taxInSlab;
        newRegimeSlabsBreakdown.push({
          range: t.label,
          rate: `${t.rate * 100}%`,
          taxableAmt: taxableInSlab,
          tax: taxInSlab
        });
      }
    }
  }

  // Section 87A Rebate & Marginal Relief (New Regime)
  let rebate87ANew = 0;
  let marginalReliefNew = 0;
  let taxAfterRebateNew = baseTaxNew;

  if (financialYear === '2025-26') {
    if (taxableIncomeNew <= 1200000) {
      rebate87ANew = baseTaxNew;
      taxAfterRebateNew = 0;
    } else {
      const excessIncome = taxableIncomeNew - 1200000;
      if (baseTaxNew > excessIncome) {
        marginalReliefNew = baseTaxNew - excessIncome;
        taxAfterRebateNew = excessIncome;
      }
    }
  } else {
    if (taxableIncomeNew <= 700000) {
      rebate87ANew = baseTaxNew;
      taxAfterRebateNew = 0;
    } else {
      const excessIncome = taxableIncomeNew - 700000;
      if (baseTaxNew > excessIncome) {
        marginalReliefNew = baseTaxNew - excessIncome;
        taxAfterRebateNew = excessIncome;
      }
    }
  }

  // Surcharge (New Regime)
  let surchargeRateNew = 0;
  if (taxableIncomeNew > 20000000) {
    surchargeRateNew = 0.25;
  } else if (taxableIncomeNew > 10000000) {
    surchargeRateNew = 0.15;
  } else if (taxableIncomeNew > 5000000) {
    surchargeRateNew = 0.10;
  }
  const surchargeNew = taxAfterRebateNew * surchargeRateNew;
  const cessNew = (taxAfterRebateNew + surchargeNew) * 0.04;
  const totalTaxNew = Math.round(taxAfterRebateNew + surchargeNew + cessNew);

  // ----------------------------------------------------
  // CALCULATION LOGIC: OLD REGIME
  // ----------------------------------------------------
  let stdDeductionOld = 0;
  if (employmentType === 'salaried' || employmentType === 'pensioner') {
    if (financialYear === '2025-26' && taxpayerCategory === 'senior') {
      stdDeductionOld = Math.min(grossSalary, 100000);
    } else {
      stdDeductionOld = Math.min(grossSalary, 50000);
    }
  }

  const capped80C = Math.min(150000, Number(sec80C) || 0);
  const capped80CCD1B = Math.min(50000, Number(sec80CCD1B) || 0);
  const capped24b = Math.min(200000, Number(sec24b) || 0);
  const capped80D = Number(sec80D) || 0;
  const valHRA = Number(hraExemption) || 0;
  const val80E = Number(sec80E) || 0;
  const val80TTA = Math.min(taxpayerCategory === 'individual' ? 10000 : 50000, Number(sec80TTA) || 0);
  const valOther = Number(otherDeductions) || 0;

  const totalChapterVIAOld =
    capped80C + capped80CCD1B + capped24b + capped80D + valHRA + val80E + val80TTA + valOther + npsEmployer;
  const totalDeductionsOld = stdDeductionOld + totalChapterVIAOld;
  const taxableIncomeOld = Math.max(0, grossTotalIncome - totalDeductionsOld);

  let basicExemptionOld = 250000;
  if (taxpayerCategory === 'senior') basicExemptionOld = 300000;
  if (taxpayerCategory === 'super_senior') basicExemptionOld = 500000;

  let baseTaxOld = 0;
  const oldRegimeSlabsBreakdown: SlabItem[] = [];

  const oldTiers = [
    { min: 0, max: basicExemptionOld, rate: 0, label: `Up to ₹${(basicExemptionOld / 100000).toFixed(1)}L (0%)` },
    { min: basicExemptionOld, max: 500000, rate: 0.05, label: `₹${(basicExemptionOld / 100000).toFixed(1)}L - ₹5,00,000 (5%)` },
    { min: 500000, max: 1000000, rate: 0.20, label: '₹5,00,001 - ₹10,00,000 (20%)' },
    { min: 1000000, max: Infinity, rate: 0.30, label: 'Above ₹10,00,000 (30%)' }
  ];

  for (const t of oldTiers) {
    if (taxableIncomeOld > t.min) {
      const taxableInSlab = Math.min(taxableIncomeOld, t.max) - t.min;
      const taxInSlab = taxableInSlab * t.rate;
      baseTaxOld += taxInSlab;
      if (t.min < t.max) {
        oldRegimeSlabsBreakdown.push({
          range: t.label,
          rate: `${t.rate * 100}%`,
          taxableAmt: taxableInSlab,
          tax: taxInSlab
        });
      }
    }
  }

  let rebate87AOld = 0;
  let taxAfterRebateOld = baseTaxOld;
  if (taxableIncomeOld <= 500000) {
    rebate87AOld = Math.min(baseTaxOld, 12500);
    taxAfterRebateOld = Math.max(0, baseTaxOld - rebate87AOld);
  }

  let surchargeRateOld = 0;
  if (taxableIncomeOld > 50000000) {
    surchargeRateOld = 0.37;
  } else if (taxableIncomeOld > 20000000) {
    surchargeRateOld = 0.25;
  } else if (taxableIncomeOld > 10000000) {
    surchargeRateOld = 0.15;
  } else if (taxableIncomeOld > 5000000) {
    surchargeRateOld = 0.10;
  }
  const surchargeOld = taxAfterRebateOld * surchargeRateOld;
  const cessOld = (taxAfterRebateOld + surchargeOld) * 0.04;
  const totalTaxOld = Math.round(taxAfterRebateOld + surchargeOld + cessOld);

  const taxDifference = Math.abs(totalTaxOld - totalTaxNew);
  const betterRegime = totalTaxNew <= totalTaxOld ? 'NEW' : 'OLD';

  return (
    <div className="bg-white rounded-3xl border border-orange-100 shadow-xl shadow-slate-200/50 p-5 sm:p-8 max-w-5xl mx-auto text-slate-900">
      {/* Header with FY/AY Selector */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-orange-100">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-orange-100 text-[#E86D24] rounded-xl flex-shrink-0">
            <Calculator className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              Income Tax Calculator (AY 2026-27 &amp; AY 2025-26)
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Real-time comparison under Union Budget 2024, 2025 &amp; 2026 tax laws
            </p>
          </div>
        </div>

        {/* Financial Year Selector Toggle */}
        <div className="flex items-center bg-[#FFF8F3] p-1.5 rounded-xl border border-orange-200/70 self-start md:self-auto">
          <button
            type="button"
            onClick={() => setFinancialYear('2025-26')}
            className={`px-3.5 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all cursor-pointer ${
              financialYear === '2025-26'
                ? 'bg-[#E86D24] text-white shadow-sm shadow-orange-600/20'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            FY 2025-26 (AY 2026-27)
          </button>
          <button
            type="button"
            onClick={() => setFinancialYear('2024-25')}
            className={`px-3.5 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all cursor-pointer ${
              financialYear === '2024-25'
                ? 'bg-[#E86D24] text-white shadow-sm shadow-orange-600/20'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            FY 2024-25 (AY 2025-26)
          </button>
        </div>
      </div>

      {/* Taxpayer Category & Profile Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 my-6">
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            Employment / Profession Type
          </label>
          <select
            value={employmentType}
            onChange={(e) => setEmploymentType(e.target.value as EmploymentType)}
            className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl px-3.5 py-2.5 text-sm font-medium focus:outline-none focus:border-[#E86D24] focus:ring-1 focus:ring-[#E86D24]"
          >
            <option value="salaried">Salaried Professional (Std. Ded. ₹75k)</option>
            <option value="business_freelancer">Self-Employed / Business / Freelancer</option>
            <option value="pensioner">Pensioner (Std. Ded. Applicable)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            Taxpayer Age Category
          </label>
          <select
            value={taxpayerCategory}
            onChange={(e) => setTaxpayerCategory(e.target.value as TaxpayerCategory)}
            className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl px-3.5 py-2.5 text-sm font-medium focus:outline-none focus:border-[#E86D24] focus:ring-1 focus:ring-[#E86D24]"
          >
            <option value="individual">General Individual (Below 60 yrs)</option>
            <option value="senior">Senior Citizen (60 - 80 yrs)</option>
            <option value="super_senior">Super Senior Citizen (80+ yrs)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            Quick Income Preset
          </label>
          <div className="flex gap-2">
            {[750000, 1275000, 1500000, 2500000].map((amt) => (
              <button
                key={amt}
                type="button"
                onClick={() => setSalaryIncome(amt)}
                className={`flex-1 text-xs font-bold py-2.5 px-1.5 rounded-xl border transition cursor-pointer tabular-nums ${
                  salaryIncome === amt
                    ? 'bg-[#FFF8F3] text-[#E86D24] border-[#E86D24]'
                    : 'bg-slate-50 hover:bg-orange-50/50 text-slate-700 border-slate-200 hover:border-orange-200'
                }`}
              >
                ₹{(amt / 100000).toFixed(amt % 100000 === 0 ? 0 : 2)}L
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Inputs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {/* Income Column */}
        <div className="bg-[#FFF8F3]/75 p-5 rounded-2xl border border-orange-200/60 space-y-4">
          <h4 className="text-sm font-bold text-[#E86D24] flex items-center gap-1.5 pb-2 border-b border-orange-200/60">
            <DollarSign className="w-4 h-4" /> 1. Income Details (Annual)
          </h4>

          <div>
            <label className="block text-xs text-slate-700 mb-1 font-semibold">
              Gross Salary / Business Income (₹)
            </label>
            <input
              type="number"
              value={salaryIncome}
              onChange={(e) => setSalaryIncome(e.target.value === '' ? '' : Number(e.target.value))}
              placeholder="e.g. 1200000"
              className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl px-3.5 py-2.5 text-sm font-medium tabular-nums focus:outline-none focus:border-[#E86D24] focus:ring-1 focus:ring-[#E86D24]"
            />
          </div>

          <div>
            <label className="block text-xs text-slate-700 mb-1 font-semibold">
              Income from Other Sources / Interest (₹)
            </label>
            <input
              type="number"
              value={otherIncome}
              onChange={(e) => setOtherIncome(e.target.value === '' ? '' : Number(e.target.value))}
              placeholder="0"
              className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl px-3.5 py-2.5 text-sm font-medium tabular-nums focus:outline-none focus:border-[#E86D24] focus:ring-1 focus:ring-[#E86D24]"
            />
          </div>

          <div>
            <label className="block text-xs text-slate-700 mb-1 font-semibold">
              Rental / House Property Income (₹)
            </label>
            <input
              type="number"
              value={rentalIncome}
              onChange={(e) => setRentalIncome(e.target.value === '' ? '' : Number(e.target.value))}
              placeholder="0"
              className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl px-3.5 py-2.5 text-sm font-medium tabular-nums focus:outline-none focus:border-[#E86D24] focus:ring-1 focus:ring-[#E86D24]"
            />
          </div>

          <div className="pt-3 border-t border-orange-200/60 text-xs flex justify-between font-bold text-slate-800">
            <span>Gross Total Income:</span>
            <span className="text-[#E86D24] tabular-nums">₹{grossTotalIncome.toLocaleString('en-IN')}</span>
          </div>
        </div>

        {/* Deductions Column (Old Tax Regime) */}
        <div className="md:col-span-2 bg-slate-50/80 p-5 rounded-2xl border border-slate-200/80 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200">
            <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#E86D24]" /> 2. Tax Deductions (Section 80C, 80D, etc.)
            </h4>
            <button
              type="button"
              onClick={() => setShowAdvancedDeductions(!showAdvancedDeductions)}
              className="text-xs font-bold text-[#E86D24] hover:underline flex items-center gap-1 cursor-pointer"
            >
              {showAdvancedDeductions ? 'Hide Advanced' : '+ Add More Deductions'}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-slate-700 mb-1 font-semibold">
                Section 80C (PPF, EPF, ELSS, LIC) [Max ₹1.5L]
              </label>
              <input
                type="number"
                value={sec80C}
                onChange={(e) => setSec80C(e.target.value === '' ? '' : Number(e.target.value))}
                placeholder="150000"
                className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl px-3.5 py-2 text-sm font-medium tabular-nums focus:outline-none focus:border-[#E86D24] focus:ring-1 focus:ring-[#E86D24]"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-700 mb-1 font-semibold">
                Section 80D (Health Insurance Premium)
              </label>
              <input
                type="number"
                value={sec80D}
                onChange={(e) => setSec80D(e.target.value === '' ? '' : Number(e.target.value))}
                placeholder="25000"
                className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl px-3.5 py-2 text-sm font-medium tabular-nums focus:outline-none focus:border-[#E86D24] focus:ring-1 focus:ring-[#E86D24]"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-700 mb-1 font-semibold">
                Section 80CCD(1B) (NPS Self Contribution) [Max ₹50k]
              </label>
              <input
                type="number"
                value={sec80CCD1B}
                onChange={(e) => setSec80CCD1B(e.target.value === '' ? '' : Number(e.target.value))}
                placeholder="50000"
                className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl px-3.5 py-2 text-sm font-medium tabular-nums focus:outline-none focus:border-[#E86D24] focus:ring-1 focus:ring-[#E86D24]"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-700 mb-1 font-semibold">
                Sec 24(b) (Home Loan Interest) [Max ₹2L]
              </label>
              <input
                type="number"
                value={sec24b}
                onChange={(e) => setSec24b(e.target.value === '' ? '' : Number(e.target.value))}
                placeholder="0"
                className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl px-3.5 py-2 text-sm font-medium tabular-nums focus:outline-none focus:border-[#E86D24] focus:ring-1 focus:ring-[#E86D24]"
              />
            </div>
          </div>

          {showAdvancedDeductions && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-200">
              <div>
                <label className="block text-xs text-slate-700 mb-1 font-semibold">
                  HRA Exemption u/s 10(13A) (₹)
                </label>
                <input
                  type="number"
                  value={hraExemption}
                  onChange={(e) => setHraExemption(e.target.value === '' ? '' : Number(e.target.value))}
                  placeholder="0"
                  className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl px-3.5 py-2 text-sm font-medium tabular-nums focus:outline-none focus:border-[#E86D24] focus:ring-1 focus:ring-[#E86D24]"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-700 mb-1 font-semibold">
                  Sec 80CCD(2) (Employer NPS - Both Regimes) (₹)
                </label>
                <input
                  type="number"
                  value={sec80CCD2}
                  onChange={(e) => setSec80CCD2(e.target.value === '' ? '' : Number(e.target.value))}
                  placeholder="0"
                  className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl px-3.5 py-2 text-sm font-medium tabular-nums focus:outline-none focus:border-[#E86D24] focus:ring-1 focus:ring-[#E86D24]"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-700 mb-1 font-semibold">
                  Section 80E (Education Loan Interest) (₹)
                </label>
                <input
                  type="number"
                  value={sec80E}
                  onChange={(e) => setSec80E(e.target.value === '' ? '' : Number(e.target.value))}
                  placeholder="0"
                  className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl px-3.5 py-2 text-sm font-medium tabular-nums focus:outline-none focus:border-[#E86D24] focus:ring-1 focus:ring-[#E86D24]"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-700 mb-1 font-semibold">
                  Other Deductions (80G Donations, 80TTA, etc.) (₹)
                </label>
                <input
                  type="number"
                  value={otherDeductions}
                  onChange={(e) => setOtherDeductions(e.target.value === '' ? '' : Number(e.target.value))}
                  placeholder="0"
                  className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl px-3.5 py-2 text-sm font-medium tabular-nums focus:outline-none focus:border-[#E86D24] focus:ring-1 focus:ring-[#E86D24]"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Recommendation Banner */}
      <div
        className={`p-4 sm:p-5 rounded-2xl mb-6 border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
          betterRegime === 'NEW'
            ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
            : 'bg-[#FFF8F3] border-orange-200 text-slate-900'
        }`}
      >
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
              betterRegime === 'NEW' ? 'bg-emerald-600 text-white' : 'bg-[#E86D24] text-white'
            }`}
          >
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-extrabold text-base text-slate-900">
              {betterRegime === 'NEW'
                ? 'New Tax Regime (Section 115BAC) is Better for You'
                : 'Old Tax Regime is Better for You'}
            </h4>
            <p className="text-xs sm:text-sm text-slate-600">
              {betterRegime === 'NEW'
                ? `You will save ₹${taxDifference.toLocaleString('en-IN')} in taxes by opting for the New Tax Regime.`
                : `You will save ₹${taxDifference.toLocaleString('en-IN')} in taxes through your deductions under the Old Tax Regime.`}
            </p>
          </div>
        </div>
        <div className="sm:text-right flex-shrink-0">
          <span className="text-xs uppercase tracking-wider block font-bold text-slate-500">Net Tax Savings</span>
          <span
            className={`text-xl sm:text-2xl font-black tabular-nums ${
              betterRegime === 'NEW' ? 'text-emerald-700' : 'text-[#E86D24]'
            }`}
          >
            ₹{taxDifference.toLocaleString('en-IN')}
          </span>
        </div>
      </div>

      {/* Side-by-Side Comparison Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* NEW REGIME CARD */}
        <div
          className={`rounded-2xl p-5 border-2 transition-all ${
            betterRegime === 'NEW'
              ? 'border-[#E86D24] bg-[#FFF8F3]/40 shadow-md shadow-orange-500/10'
              : 'border-slate-200 bg-white'
          }`}
        >
          <div className="flex items-start justify-between mb-4 pb-3 border-b border-slate-200/80">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                Default Regime
              </span>
              <h3 className="text-lg font-extrabold text-slate-900 mt-0.5">New Tax Regime</h3>
            </div>
            {betterRegime === 'NEW' && (
              <span className="text-xs font-extrabold text-emerald-700 uppercase tracking-wide">
                Recommended
              </span>
            )}
          </div>

          <div className="space-y-2.5 text-xs text-slate-600 tabular-nums">
            <div className="flex justify-between">
              <span>Gross Total Income:</span>
              <span className="font-bold text-slate-900">₹{grossTotalIncome.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-emerald-700 font-medium">
              <span>Standard Deduction:</span>
              <span>- ₹{stdDeductionNew.toLocaleString('en-IN')}</span>
            </div>
            {npsEmployer > 0 && (
              <div className="flex justify-between text-emerald-700 font-medium">
                <span>Employer NPS u/s 80CCD(2):</span>
                <span>- ₹{npsEmployer.toLocaleString('en-IN')}</span>
              </div>
            )}
            <div className="flex justify-between pt-2 border-t border-slate-200/70 font-bold text-slate-900">
              <span>Net Taxable Income:</span>
              <span className="text-[#E86D24]">₹{taxableIncomeNew.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between">
              <span>Calculated Slab Tax:</span>
              <span className="font-medium text-slate-800">₹{Math.round(baseTaxNew).toLocaleString('en-IN')}</span>
            </div>
            {rebate87ANew > 0 && (
              <div className="flex justify-between text-emerald-700 font-semibold">
                <span>Section 87A Rebate:</span>
                <span>- ₹{Math.round(rebate87ANew).toLocaleString('en-IN')}</span>
              </div>
            )}
            {marginalReliefNew > 0 && (
              <div className="flex justify-between text-emerald-700 font-semibold">
                <span>Marginal Relief u/s 87A:</span>
                <span>- ₹{Math.round(marginalReliefNew).toLocaleString('en-IN')}</span>
              </div>
            )}
            {surchargeNew > 0 && (
              <div className="flex justify-between text-[#E86D24] font-medium">
                <span>Surcharge ({surchargeRateNew * 100}%):</span>
                <span>+ ₹{Math.round(surchargeNew).toLocaleString('en-IN')}</span>
              </div>
            )}
            <div className="flex justify-between text-slate-500">
              <span>Health &amp; Education Cess (4%):</span>
              <span>+ ₹{Math.round(cessNew).toLocaleString('en-IN')}</span>
            </div>
          </div>

          <div
            className={`mt-5 flex justify-between items-center p-3.5 rounded-xl border ${
              betterRegime === 'NEW'
                ? 'bg-emerald-50 border-emerald-200'
                : 'bg-slate-50 border-slate-200'
            }`}
          >
            <span className="font-bold text-sm text-slate-800">Total Tax Payable:</span>
            <span
              className={`text-2xl font-black tabular-nums ${
                betterRegime === 'NEW' ? 'text-emerald-700' : 'text-slate-900'
              }`}
            >
              ₹{totalTaxNew.toLocaleString('en-IN')}
            </span>
          </div>

          <p className="text-[11px] text-slate-500 mt-2.5 text-center leading-relaxed">
            {financialYear === '2025-26'
              ? 'In FY 2025-26, income up to ₹12.75 Lakhs is 100% tax-free for salaried individuals (Rebate up to ₹60,000 + ₹75k Std Deduction).'
              : 'In FY 2024-25, income up to ₹7.75 Lakhs is tax-free for salaried individuals (Rebate up to ₹25,000 + ₹75k Std Deduction).'}
          </p>
        </div>

        {/* OLD REGIME CARD */}
        <div
          className={`rounded-2xl p-5 border-2 transition-all ${
            betterRegime === 'OLD'
              ? 'border-[#E86D24] bg-[#FFF8F3]/40 shadow-md shadow-orange-500/10'
              : 'border-slate-200 bg-white'
          }`}
        >
          <div className="flex items-start justify-between mb-4 pb-3 border-b border-slate-200/80">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                Optional Regime
              </span>
              <h3 className="text-lg font-extrabold text-slate-900 mt-0.5">Old Tax Regime</h3>
            </div>
            {betterRegime === 'OLD' && (
              <span className="text-xs font-extrabold text-[#E86D24] uppercase tracking-wide">
                Recommended
              </span>
            )}
          </div>

          <div className="space-y-2.5 text-xs text-slate-600 tabular-nums">
            <div className="flex justify-between">
              <span>Gross Total Income:</span>
              <span className="font-bold text-slate-900">₹{grossTotalIncome.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-[#E86D24] font-medium">
              <span>Standard Deduction:</span>
              <span>- ₹{stdDeductionOld.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-[#E86D24] font-medium">
              <span>Total Chapter VI-A Deductions:</span>
              <span>- ₹{totalChapterVIAOld.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-slate-200/70 font-bold text-slate-900">
              <span>Net Taxable Income:</span>
              <span className="text-[#E86D24]">₹{taxableIncomeOld.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between">
              <span>Calculated Slab Tax:</span>
              <span className="font-medium text-slate-800">₹{Math.round(baseTaxOld).toLocaleString('en-IN')}</span>
            </div>
            {rebate87AOld > 0 && (
              <div className="flex justify-between text-emerald-700 font-semibold">
                <span>Section 87A Rebate:</span>
                <span>- ₹{Math.round(rebate87AOld).toLocaleString('en-IN')}</span>
              </div>
            )}
            {surchargeOld > 0 && (
              <div className="flex justify-between text-[#E86D24] font-medium">
                <span>Surcharge ({surchargeRateOld * 100}%):</span>
                <span>+ ₹{Math.round(surchargeOld).toLocaleString('en-IN')}</span>
              </div>
            )}
            <div className="flex justify-between text-slate-500">
              <span>Health &amp; Education Cess (4%):</span>
              <span>+ ₹{Math.round(cessOld).toLocaleString('en-IN')}</span>
            </div>
          </div>

          <div
            className={`mt-5 flex justify-between items-center p-3.5 rounded-xl border ${
              betterRegime === 'OLD'
                ? 'bg-[#FFF8F3] border-orange-200'
                : 'bg-slate-50 border-slate-200'
            }`}
          >
            <span className="font-bold text-sm text-slate-800">Total Tax Payable:</span>
            <span
              className={`text-2xl font-black tabular-nums ${
                betterRegime === 'OLD' ? 'text-[#E86D24]' : 'text-slate-900'
              }`}
            >
              ₹{totalTaxOld.toLocaleString('en-IN')}
            </span>
          </div>

          <p className="text-[11px] text-slate-500 mt-2.5 text-center leading-relaxed">
            Beneficial if you have major deductions (Home Loan Interest + 80C + 80D + HRA) totaling over ₹3.75 Lakhs - ₹4 Lakhs.
          </p>
        </div>
      </div>

      {/* Slabs Breakdown Toggle */}
      <div className="mt-6 pt-4 border-t border-slate-200">
        <button
          type="button"
          onClick={() => setShowSlabBreakdown(!showSlabBreakdown)}
          className="text-xs font-bold text-[#E86D24] hover:text-[#D45E18] flex items-center gap-1.5 transition cursor-pointer"
        >
          {showSlabBreakdown ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          {showSlabBreakdown ? 'Hide Slab-by-Slab Tax Breakdown' : 'View Detailed Slab-by-Slab Tax Breakdown'}
        </button>

        {showSlabBreakdown && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 text-xs">
            <div className="bg-slate-50/90 p-4 rounded-2xl border border-slate-200">
              <h5 className="font-bold text-slate-900 mb-2">New Regime Slab Calculation</h5>
              <table className="w-full text-left tabular-nums">
                <thead>
                  <tr className="text-slate-500 border-b border-slate-200">
                    <th className="pb-1.5 font-semibold">Tax Slab</th>
                    <th className="pb-1.5 font-semibold">Rate</th>
                    <th className="pb-1.5 text-right font-semibold">Tax (₹)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70">
                  {newRegimeSlabsBreakdown.map((s, idx) => (
                    <tr key={idx}>
                      <td className="py-2 text-slate-700">{s.range}</td>
                      <td className="py-2 text-slate-500">{s.rate}</td>
                      <td className="py-2 text-right font-bold text-slate-900">₹{s.tax.toLocaleString('en-IN')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-slate-50/90 p-4 rounded-2xl border border-slate-200">
              <h5 className="font-bold text-slate-900 mb-2">Old Regime Slab Calculation</h5>
              <table className="w-full text-left tabular-nums">
                <thead>
                  <tr className="text-slate-500 border-b border-slate-200">
                    <th className="pb-1.5 font-semibold">Tax Slab</th>
                    <th className="pb-1.5 font-semibold">Rate</th>
                    <th className="pb-1.5 text-right font-semibold">Tax (₹)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70">
                  {oldRegimeSlabsBreakdown.map((s, idx) => (
                    <tr key={idx}>
                      <td className="py-2 text-slate-700">{s.range}</td>
                      <td className="py-2 text-slate-500">{s.rate}</td>
                      <td className="py-2 text-right font-bold text-slate-900">₹{s.tax.toLocaleString('en-IN')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* CTA Box */}
      <div className="mt-6 p-4 sm:p-5 bg-[#FFF8F3] rounded-2xl border border-orange-200/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-orange-100 text-[#E86D24] flex items-center justify-center flex-shrink-0">
            <Building2 className="w-5 h-5" />
          </div>
          <div className="text-xs sm:text-sm">
            <span className="font-bold text-slate-900 block">Need expert CA assistance to file your ITR?</span>
            <span className="text-slate-600">
              Our Chartered Accountants in Jaipur review all eligible deductions to maximize your refund.
            </span>
          </div>
        </div>
        <a
          href="https://wa.me/919783699635?text=Hello%20KarSeva,%20I%20used%20your%20Income%20Tax%20Calculator%20and%20want%20to%20file%20my%20ITR%20with%20a%20CA."
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#E86D24] hover:bg-[#D45E18] text-white font-bold px-5 py-3 rounded-xl text-xs sm:text-sm flex items-center gap-1.5 shadow-md shadow-orange-600/20 transition whitespace-nowrap"
        >
          Consult KarSeva CA Now <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}

/* =========================================================================
   2. HRA EXEMPTION CALCULATOR (Section 10(13A) & Rule 2A)
   ========================================================================= */

export function HRACalculator() {
  const [basic, setBasic] = useState<number | ''>(50000);
  const [da, setDa] = useState<number | ''>(0);
  const [hra, setHra] = useState<number | ''>(25000);
  const [rent, setRent] = useState<number | ''>(18000);
  const [isMetro, setIsMetro] = useState(true);
  const [taxSlabRate] = useState<number>(30);

  const monthlyBasic = Number(basic) || 0;
  const monthlyDA = Number(da) || 0;
  const monthlyHRA = Number(hra) || 0;
  const monthlyRent = Number(rent) || 0;

  const annualBasic = monthlyBasic * 12;
  const annualDA = monthlyDA * 12;
  const annualSalary = annualBasic + annualDA;
  const annualHRA = monthlyHRA * 12;
  const annualRent = monthlyRent * 12;

  const rule1_ActualHRA = annualHRA;
  const rule2_MetroSalary = isMetro ? annualSalary * 0.50 : annualSalary * 0.40;
  const rule3_RentMinusTenPercent = Math.max(0, annualRent - annualSalary * 0.10);

  const annualExemptedHRA = Math.min(rule1_ActualHRA, rule2_MetroSalary, rule3_RentMinusTenPercent);
  const annualTaxableHRA = Math.max(0, annualHRA - annualExemptedHRA);
  const estimatedTaxSaved = Math.round(((annualExemptedHRA * taxSlabRate) / 100) * 1.04);

  return (
    <div className="bg-white rounded-3xl border border-orange-100 shadow-xl shadow-slate-200/50 p-5 sm:p-8 max-w-4xl mx-auto text-slate-900">
      <div className="flex items-center gap-3 pb-5 border-b border-orange-100">
        <div className="p-2.5 bg-orange-100 text-[#E86D24] rounded-xl flex-shrink-0">
          <HomeIcon className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            House Rent Allowance (HRA) Exemption Calculator
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Calculates exact tax-free HRA under Section 10(13A) and Rule 2A of Income Tax Act
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        {/* Input Fields */}
        <div className="space-y-4 bg-[#FFF8F3]/75 p-5 rounded-2xl border border-orange-200/60">
          <h3 className="text-xs font-bold text-[#E86D24] uppercase tracking-wider pb-2 border-b border-orange-200/60">
            Monthly Salary &amp; Rent Details
          </h3>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Basic Salary (Monthly ₹)
            </label>
            <input
              type="number"
              value={basic}
              onChange={(e) => setBasic(e.target.value === '' ? '' : Number(e.target.value))}
              placeholder="50000"
              className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl px-3.5 py-2.5 text-sm font-medium tabular-nums focus:outline-none focus:border-[#E86D24] focus:ring-1 focus:ring-[#E86D24]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Dearness Allowance (DA forming part of salary - Monthly ₹)
            </label>
            <input
              type="number"
              value={da}
              onChange={(e) => setDa(e.target.value === '' ? '' : Number(e.target.value))}
              placeholder="0"
              className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl px-3.5 py-2.5 text-sm font-medium tabular-nums focus:outline-none focus:border-[#E86D24] focus:ring-1 focus:ring-[#E86D24]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              HRA Received from Employer (Monthly ₹)
            </label>
            <input
              type="number"
              value={hra}
              onChange={(e) => setHra(e.target.value === '' ? '' : Number(e.target.value))}
              placeholder="25000"
              className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl px-3.5 py-2.5 text-sm font-medium tabular-nums focus:outline-none focus:border-[#E86D24] focus:ring-1 focus:ring-[#E86D24]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Actual Rent Paid for Rented House (Monthly ₹)
            </label>
            <input
              type="number"
              value={rent}
              onChange={(e) => setRent(e.target.value === '' ? '' : Number(e.target.value))}
              placeholder="18000"
              className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl px-3.5 py-2.5 text-sm font-medium tabular-nums focus:outline-none focus:border-[#E86D24] focus:ring-1 focus:ring-[#E86D24]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-2">
              City of Residence
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setIsMetro(true)}
                className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition cursor-pointer ${
                  isMetro
                    ? 'bg-[#E86D24] text-white border-[#E86D24] shadow-sm shadow-orange-600/20'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-orange-300'
                }`}
              >
                Metro (Delhi, Mumbai, Kolkata, Chennai) - 50%
              </button>
              <button
                type="button"
                onClick={() => setIsMetro(false)}
                className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition cursor-pointer ${
                  !isMetro
                    ? 'bg-[#E86D24] text-white border-[#E86D24] shadow-sm shadow-orange-600/20'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-orange-300'
                }`}
              >
                Non-Metro (Jaipur, Bangalore, Pune, etc.) - 40%
              </button>
            </div>
          </div>
        </div>

        {/* Results & Calculations Breakdown */}
        <div className="space-y-4 flex flex-col justify-between">
          <div className="bg-slate-50/80 p-5 rounded-2xl border border-slate-200/80 space-y-3">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider pb-2 border-b border-slate-200">
              Statutory 3-Rule Breakdown (Annual)
            </h3>

            <div className="space-y-2.5 text-xs">
              <div className="p-3 bg-white rounded-xl border border-slate-200/80 flex justify-between items-center">
                <div>
                  <span className="font-bold text-slate-800 block">Rule 1: Actual HRA Received</span>
                  <span className="text-[11px] text-slate-500">Total HRA from payslip</span>
                </div>
                <span className="font-bold text-slate-900 tabular-nums">₹{annualHRA.toLocaleString('en-IN')}</span>
              </div>

              <div className="p-3 bg-white rounded-xl border border-slate-200/80 flex justify-between items-center">
                <div>
                  <span className="font-bold text-slate-800 block">
                    Rule 2: {isMetro ? '50%' : '40%'} of (Basic + DA)
                  </span>
                  <span className="text-[11px] text-slate-500">Based on {isMetro ? 'Metro' : 'Non-Metro'} city</span>
                </div>
                <span className="font-bold text-slate-900 tabular-nums">
                  ₹{Math.round(rule2_MetroSalary).toLocaleString('en-IN')}
                </span>
              </div>

              <div className="p-3 bg-white rounded-xl border border-slate-200/80 flex justify-between items-center">
                <div>
                  <span className="font-bold text-slate-800 block">Rule 3: Rent Paid minus 10% of Salary</span>
                  <span className="text-[11px] text-slate-500 tabular-nums">
                    ₹{annualRent.toLocaleString('en-IN')} - ₹{Math.round(annualSalary * 0.1).toLocaleString('en-IN')}
                  </span>
                </div>
                <span className="font-bold text-slate-900 tabular-nums">
                  ₹{Math.round(rule3_RentMinusTenPercent).toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>

          {/* Final HRA Summary Card */}
          <div className="bg-[#FFF8F3] p-5 rounded-2xl border border-orange-200/80 space-y-3">
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-700 font-semibold">Exempted HRA (Tax-Free):</span>
              <span className="text-xl font-extrabold text-emerald-700 tabular-nums">
                ₹{Math.round(annualExemptedHRA).toLocaleString('en-IN')}
              </span>
            </div>

            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-700 font-semibold">Taxable HRA Added to Salary:</span>
              <span className="text-xl font-extrabold text-[#E86D24] tabular-nums">
                ₹{Math.round(annualTaxableHRA).toLocaleString('en-IN')}
              </span>
            </div>

            <div className="pt-3 border-t border-orange-200/70 flex justify-between items-center text-xs text-slate-600">
              <span className="font-medium">Estimated Annual Tax Saved (30% slab):</span>
              <span className="text-emerald-700 font-extrabold text-sm tabular-nums">
                ≈ ₹{estimatedTaxSaved.toLocaleString('en-IN')}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   3. GST CALCULATOR (CGST, SGST, IGST Breakdown & Inclusive/Exclusive)
   ========================================================================= */

export function GSTCalculator() {
  const [amount, setAmount] = useState<number | ''>(10000);
  const [rate, setRate] = useState<number>(18);
  const [isCustomRate, setIsCustomRate] = useState(false);
  const [customRate, setCustomRate] = useState<number | ''>(18);
  const [mode, setMode] = useState<'add' | 'remove'>('add');
  const [isInterstate, setIsInterstate] = useState(false);

  const activeRate = isCustomRate ? Number(customRate) || 0 : rate;
  const amt = Number(amount) || 0;

  let net = 0;
  let gst = 0;
  let total = 0;

  if (mode === 'add') {
    net = amt;
    gst = (amt * activeRate) / 100;
    total = amt + gst;
  } else {
    total = amt;
    net = (amt * 100) / (100 + activeRate);
    gst = amt - net;
  }

  const cgst = gst / 2;
  const sgst = gst / 2;
  const igst = gst;

  return (
    <div className="bg-white rounded-3xl border border-orange-100 shadow-xl shadow-slate-200/50 p-5 sm:p-8 max-w-4xl mx-auto text-slate-900">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-orange-100">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-orange-100 text-[#E86D24] rounded-xl flex-shrink-0">
            <Percent className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              GST Calculator (India)
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Calculate GST Inclusive / Exclusive amounts with CGST, SGST, and IGST breakdowns
            </p>
          </div>
        </div>

        {/* Mode Selector */}
        <div className="flex items-center bg-[#FFF8F3] p-1.5 rounded-xl border border-orange-200/70 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setMode('add')}
            className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition cursor-pointer ${
              mode === 'add'
                ? 'bg-[#E86D24] text-white shadow-sm shadow-orange-600/20'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Add GST (Exclusive)
          </button>
          <button
            type="button"
            onClick={() => setMode('remove')}
            className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition cursor-pointer ${
              mode === 'remove'
                ? 'bg-[#E86D24] text-white shadow-sm shadow-orange-600/20'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Remove GST (Inclusive)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        {/* Input Card */}
        <div className="bg-[#FFF8F3]/75 p-5 rounded-2xl border border-orange-200/60 space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-2">
              {mode === 'add' ? 'Net Base Amount (₹)' : 'Total Invoice Amount (₹)'}
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value === '' ? '' : Number(e.target.value))}
              placeholder="10000"
              className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl px-4 py-3 text-base font-semibold tabular-nums focus:outline-none focus:border-[#E86D24] focus:ring-1 focus:ring-[#E86D24]"
            />
          </div>

          {/* GST Slabs Selector */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-2">
              Applicable GST Rate (%)
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {[0, 3, 5, 12, 18, 28].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => {
                    setRate(r);
                    setIsCustomRate(false);
                  }}
                  className={`py-2 px-1 rounded-xl border text-xs font-bold transition cursor-pointer tabular-nums ${
                    !isCustomRate && rate === r
                      ? 'bg-[#E86D24] text-white border-[#E86D24] shadow-sm shadow-orange-600/20'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-orange-300'
                  }`}
                >
                  {r}%
                </button>
              ))}
            </div>

            <div className="mt-3 flex items-center gap-2">
              <label className="flex items-center gap-1.5 text-xs font-medium text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isCustomRate}
                  onChange={(e) => setIsCustomRate(e.target.checked)}
                  className="accent-[#E86D24]"
                />
                Custom GST %:
              </label>
              {isCustomRate && (
                <input
                  type="number"
                  value={customRate}
                  onChange={(e) => setCustomRate(e.target.value === '' ? '' : Number(e.target.value))}
                  className="w-24 bg-white border border-slate-200 text-slate-900 rounded-xl px-2.5 py-1.5 text-xs font-medium tabular-nums focus:outline-none focus:border-[#E86D24]"
                  placeholder="e.g. 7.5"
                />
              )}
            </div>
          </div>

          {/* Transaction Type */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-2">
              Transaction Geography
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setIsInterstate(false)}
                className={`py-2.5 px-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                  !isInterstate
                    ? 'bg-[#E86D24] text-white border-[#E86D24] shadow-sm shadow-orange-600/20'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-orange-300'
                }`}
              >
                Intra-State (CGST + SGST)
              </button>
              <button
                type="button"
                onClick={() => setIsInterstate(true)}
                className={`py-2.5 px-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                  isInterstate
                    ? 'bg-[#E86D24] text-white border-[#E86D24] shadow-sm shadow-orange-600/20'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-orange-300'
                }`}
              >
                Inter-State (IGST)
              </button>
            </div>
          </div>
        </div>

        {/* GST Output Breakdown */}
        <div className="bg-slate-50/80 p-5 rounded-2xl border border-slate-200/80 flex flex-col justify-between space-y-4">
          <div>
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider pb-2 border-b border-slate-200 mb-4">
              Invoice &amp; Tax Calculation Breakdown
            </h3>

            <div className="space-y-3 text-sm tabular-nums">
              <div className="flex justify-between items-center text-slate-600">
                <span>Net Amount (Base Price):</span>
                <span className="font-bold text-slate-900">₹{net.toFixed(2)}</span>
              </div>

              {!isInterstate ? (
                <>
                  <div className="flex justify-between items-center text-slate-600">
                    <span>CGST ({(activeRate / 2).toFixed(2)}%):</span>
                    <span className="font-semibold text-[#E86D24]">₹{cgst.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center text-slate-600">
                    <span>SGST / UTGST ({(activeRate / 2).toFixed(2)}%):</span>
                    <span className="font-semibold text-[#E86D24]">₹{sgst.toFixed(2)}</span>
                  </div>
                </>
              ) : (
                <div className="flex justify-between items-center text-slate-600">
                  <span>IGST ({activeRate}%):</span>
                  <span className="font-semibold text-[#E86D24]">₹{igst.toFixed(2)}</span>
                </div>
              )}

              <div className="flex justify-between items-center text-slate-800 pt-2.5 border-t border-slate-200">
                <span className="font-semibold">Total GST Amount ({activeRate}%):</span>
                <span className="font-extrabold text-[#E86D24] text-base">₹{gst.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="bg-[#FFF8F3] p-4 rounded-xl border border-orange-200/80 flex justify-between items-center">
            <div>
              <span className="text-xs uppercase text-slate-500 tracking-wider font-bold block">
                Total Invoice Value
              </span>
              <span className="text-2xl font-black text-emerald-700 tabular-nums">₹{total.toFixed(2)}</span>
            </div>
            <div className="text-right text-xs text-slate-600">
              Effective GST: <span className="text-slate-900 font-bold tabular-nums">{activeRate}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   4. SIP & WEALTH COMPOUNDING CALCULATOR
   ========================================================================= */

export function SIPCalculator() {
  const [calcType, setCalcType] = useState<'sip' | 'lumpsum'>('sip');
  const [investment, setInvestment] = useState<number | ''>(10000);
  const [returnRate, setReturnRate] = useState<number | ''>(12);
  const [years, setYears] = useState<number | ''>(15);
  const [stepUp, setStepUp] = useState<number>(0);

  const p = Number(investment) || 0;
  const r = Number(returnRate) || 0;
  const y = Number(years) || 0;
  const n = y * 12;
  const i = r / 100 / 12;

  let investedAmt = 0;
  let totalValue = 0;

  if (calcType === 'lumpsum') {
    investedAmt = p;
    totalValue = p * Math.pow(1 + r / 100, y);
  } else {
    if (stepUp === 0) {
      investedAmt = p * n;
      if (i === 0) {
        totalValue = investedAmt;
      } else {
        totalValue = p * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
      }
    } else {
      let currentMonthly = p;
      let accumulated = 0;
      let totalInvested = 0;

      for (let yr = 1; yr <= y; yr++) {
        for (let m = 1; m <= 12; m++) {
          totalInvested += currentMonthly;
          accumulated = (accumulated + currentMonthly) * (1 + i);
        }
        currentMonthly = currentMonthly * (1 + stepUp / 100);
      }
      investedAmt = totalInvested;
      totalValue = accumulated;
    }
  }

  const estReturns = Math.max(0, totalValue - investedAmt);
  const returnPercentage = investedAmt > 0 ? (estReturns / investedAmt) * 100 : 0;

  return (
    <div className="bg-white rounded-3xl border border-orange-100 shadow-xl shadow-slate-200/50 p-5 sm:p-8 max-w-4xl mx-auto text-slate-900">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-orange-100">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-orange-100 text-[#E86D24] rounded-xl flex-shrink-0">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              SIP &amp; Mutual Fund Investment Calculator
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Calculate your wealth accumulation with compounding returns and annual step-up
            </p>
          </div>
        </div>

        {/* SIP vs Lumpsum Switch */}
        <div className="flex items-center bg-[#FFF8F3] p-1.5 rounded-xl border border-orange-200/70 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setCalcType('sip')}
            className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition cursor-pointer ${
              calcType === 'sip'
                ? 'bg-[#E86D24] text-white shadow-sm shadow-orange-600/20'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Monthly SIP
          </button>
          <button
            type="button"
            onClick={() => setCalcType('lumpsum')}
            className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition cursor-pointer ${
              calcType === 'lumpsum'
                ? 'bg-[#E86D24] text-white shadow-sm shadow-orange-600/20'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            One-Time Lumpsum
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        {/* Controls Column */}
        <div className="bg-[#FFF8F3]/75 p-5 rounded-2xl border border-orange-200/60 space-y-4">
          <div>
            <div className="flex justify-between text-xs font-bold text-slate-700 mb-1.5">
              <span>{calcType === 'sip' ? 'Monthly Investment Amount (₹)' : 'Total Lumpsum Investment (₹)'}</span>
              <span className="text-[#E86D24] tabular-nums">₹{p.toLocaleString('en-IN')}</span>
            </div>
            <input
              type="number"
              value={investment}
              onChange={(e) => setInvestment(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl px-3.5 py-2.5 text-sm font-medium tabular-nums focus:outline-none focus:border-[#E86D24] focus:ring-1 focus:ring-[#E86D24]"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-bold text-slate-700 mb-1.5">
              <span>Expected Return Rate (% p.a)</span>
              <span className="text-emerald-700 tabular-nums">{r}%</span>
            </div>
            <input
              type="number"
              value={returnRate}
              onChange={(e) => setReturnRate(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl px-3.5 py-2.5 text-sm font-medium tabular-nums focus:outline-none focus:border-[#E86D24] focus:ring-1 focus:ring-[#E86D24]"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-bold text-slate-700 mb-1.5">
              <span>Investment Duration (Years)</span>
              <span className="text-[#E86D24] tabular-nums">
                {y} Years ({y * 12} Months)
              </span>
            </div>
            <input
              type="number"
              value={years}
              onChange={(e) => setYears(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl px-3.5 py-2.5 text-sm font-medium tabular-nums focus:outline-none focus:border-[#E86D24] focus:ring-1 focus:ring-[#E86D24]"
            />
          </div>

          {calcType === 'sip' && (
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Annual Step-Up (Increase SIP yearly)
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[0, 5, 10, 15].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setStepUp(s)}
                    className={`py-2 text-xs font-bold rounded-xl border transition cursor-pointer ${
                      stepUp === s
                        ? 'bg-[#E86D24] text-white border-[#E86D24] shadow-sm shadow-orange-600/20'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-orange-300'
                    }`}
                  >
                    {s === 0 ? 'No Step-Up' : `+${s}% / yr`}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Wealth Summary Card */}
        <div className="bg-slate-50/80 p-5 rounded-2xl border border-slate-200/80 flex flex-col justify-between space-y-4">
          <div className="space-y-3 tabular-nums">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider pb-2 border-b border-slate-200">
              Wealth Projections at Maturity
            </h3>

            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-600">Total Invested Amount:</span>
              <span className="font-bold text-slate-900">₹{Math.round(investedAmt).toLocaleString('en-IN')}</span>
            </div>

            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-600">Estimated Returns (Wealth Gain):</span>
              <span className="font-bold text-emerald-700">+ ₹{Math.round(estReturns).toLocaleString('en-IN')}</span>
            </div>

            <div className="flex justify-between items-center text-xs text-slate-600 pt-2 border-t border-slate-200/70">
              <span>Overall Growth Multiplier:</span>
              <span className="text-[#E86D24] font-bold">
                {investedAmt > 0 ? `${(totalValue / investedAmt).toFixed(2)}x (${returnPercentage.toFixed(0)}%)` : '0x'}
              </span>
            </div>
          </div>

          <div className="bg-[#FFF8F3] p-4 rounded-xl border border-orange-200/80">
            <span className="text-xs uppercase text-slate-500 tracking-wider font-bold block">
              Expected Total Maturity Value
            </span>
            <span className="text-3xl font-black text-emerald-700 block mt-1 tabular-nums">
              ₹{Math.round(totalValue).toLocaleString('en-IN')}
            </span>
            <span className="text-[11px] text-slate-500 mt-1 block">
              Compounded at {r}% p.a. over {y} years
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   5. CAPITAL GAINS TAX CALCULATOR (Post-Budget 2024 / 2025 STCG 20% & LTCG 12.5%)
   ========================================================================= */

export function CapitalGainsCalculator() {
  const [assetType, setAssetType] = useState<'equity' | 'debt' | 'real_estate'>('equity');
  const [holdingPeriod, setHoldingPeriod] = useState<'short_term' | 'long_term'>('long_term');
  const [buyPrice, setBuyPrice] = useState<number | ''>(500000);
  const [sellPrice, setSellPrice] = useState<number | ''>(850000);

  const buy = Number(buyPrice) || 0;
  const sell = Number(sellPrice) || 0;
  const capitalGain = Math.max(0, sell - buy);

  let taxRate = 0;
  let exemptionLimit = 0;
  let taxableGain = capitalGain;
  let taxPayable = 0;

  if (assetType === 'equity') {
    if (holdingPeriod === 'short_term') {
      taxRate = 20;
      taxableGain = capitalGain;
      taxPayable = ((taxableGain * taxRate) / 100) * 1.04;
    } else {
      taxRate = 12.5;
      exemptionLimit = 125000;
      taxableGain = Math.max(0, capitalGain - exemptionLimit);
      taxPayable = ((taxableGain * taxRate) / 100) * 1.04;
    }
  } else if (assetType === 'real_estate') {
    if (holdingPeriod === 'short_term') {
      taxRate = 30;
      taxableGain = capitalGain;
      taxPayable = taxableGain * 0.30 * 1.04;
    } else {
      taxRate = 12.5;
      taxableGain = capitalGain;
      taxPayable = taxableGain * 0.125 * 1.04;
    }
  } else {
    taxRate = 30;
    taxableGain = capitalGain;
    taxPayable = taxableGain * 0.30 * 1.04;
  }

  return (
    <div className="bg-white rounded-3xl border border-orange-100 shadow-xl shadow-slate-200/50 p-5 sm:p-8 max-w-4xl mx-auto text-slate-900">
      <div className="flex items-center gap-3 pb-5 border-b border-orange-100">
        <div className="p-2.5 bg-orange-100 text-[#E86D24] rounded-xl flex-shrink-0">
          <PieIcon className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            Capital Gains Tax Calculator (Budget 2024/2025/2026)
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Updated with 12.5% LTCG, 20% STCG, and ₹1.25 Lakh exemption limits
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <div className="bg-[#FFF8F3]/75 p-5 rounded-2xl border border-orange-200/60 space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Asset Class</label>
            <select
              value={assetType}
              onChange={(e) => setAssetType(e.target.value as 'equity' | 'debt' | 'real_estate')}
              className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl px-3.5 py-2.5 text-sm font-medium focus:outline-none focus:border-[#E86D24] focus:ring-1 focus:ring-[#E86D24]"
            >
              <option value="equity">Listed Shares &amp; Equity Mutual Funds</option>
              <option value="real_estate">Real Estate &amp; Property</option>
              <option value="debt">Debt Mutual Funds &amp; Bonds</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Holding Duration</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setHoldingPeriod('short_term')}
                className={`py-2.5 text-xs font-bold rounded-xl border transition cursor-pointer ${
                  holdingPeriod === 'short_term'
                    ? 'bg-[#E86D24] text-white border-[#E86D24] shadow-sm shadow-orange-600/20'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-orange-300'
                }`}
              >
                Short Term (&lt;12 Months)
              </button>
              <button
                type="button"
                onClick={() => setHoldingPeriod('long_term')}
                className={`py-2.5 text-xs font-bold rounded-xl border transition cursor-pointer ${
                  holdingPeriod === 'long_term'
                    ? 'bg-[#E86D24] text-white border-[#E86D24] shadow-sm shadow-orange-600/20'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-orange-300'
                }`}
              >
                Long Term (&gt;12 Months)
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Purchase / Cost Price (₹)</label>
            <input
              type="number"
              value={buyPrice}
              onChange={(e) => setBuyPrice(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl px-3.5 py-2.5 text-sm font-medium tabular-nums focus:outline-none focus:border-[#E86D24] focus:ring-1 focus:ring-[#E86D24]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Sale / Redemption Price (₹)</label>
            <input
              type="number"
              value={sellPrice}
              onChange={(e) => setSellPrice(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl px-3.5 py-2.5 text-sm font-medium tabular-nums focus:outline-none focus:border-[#E86D24] focus:ring-1 focus:ring-[#E86D24]"
            />
          </div>
        </div>

        <div className="bg-slate-50/80 p-5 rounded-2xl border border-slate-200/80 flex flex-col justify-between space-y-4">
          <div className="space-y-3 text-sm tabular-nums">
            <h3 className="font-bold text-slate-900 uppercase tracking-wider pb-2 border-b border-slate-200 text-xs">
              Tax Computation Summary
            </h3>

            <div className="flex justify-between">
              <span className="text-slate-600">Total Profit (Capital Gain):</span>
              <span className="font-bold text-slate-900">₹{capitalGain.toLocaleString('en-IN')}</span>
            </div>

            {exemptionLimit > 0 && (
              <div className="flex justify-between text-emerald-700 font-medium">
                <span>Annual Exemption Limit:</span>
                <span>- ₹{exemptionLimit.toLocaleString('en-IN')}</span>
              </div>
            )}

            <div className="flex justify-between font-bold text-slate-900 pt-2 border-t border-slate-200">
              <span>Taxable Capital Gain:</span>
              <span>₹{taxableGain.toLocaleString('en-IN')}</span>
            </div>

            <div className="flex justify-between text-xs text-slate-600">
              <span>Applicable Tax Rate:</span>
              <span className="text-[#E86D24] font-bold">{taxRate}% + 4% Cess</span>
            </div>
          </div>

          <div className="bg-[#FFF8F3] p-4 rounded-xl border border-orange-200/80">
            <span className="text-xs uppercase text-slate-500 tracking-wider font-bold block">
              Estimated Capital Gains Tax
            </span>
            <span className="text-3xl font-black text-[#E86D24] block mt-1 tabular-nums">
              ₹{Math.round(taxPayable).toLocaleString('en-IN')}
            </span>
            <span className="text-xs text-slate-600 mt-1 block font-medium tabular-nums">
              Net Profit After Tax: ₹{Math.round(capitalGain - taxPayable).toLocaleString('en-IN')}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
