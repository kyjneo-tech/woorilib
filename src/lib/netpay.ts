export const RATES = { pension: 0.0475, health: 0.03595, ltc: 0.1314, employ: 0.009 };
export const PENSION_MIN = 400_000;
export const PENSION_MAX = 6_370_000;

export function earnedIncomeDeduction(s: number) {
  let d: number;
  if (s <= 5_000_000) d = s * 0.7;
  else if (s <= 15_000_000) d = 3_500_000 + (s - 5_000_000) * 0.4;
  else if (s <= 45_000_000) d = 7_500_000 + (s - 15_000_000) * 0.15;
  else if (s <= 100_000_000) d = 12_000_000 + (s - 45_000_000) * 0.05;
  else d = 14_750_000 + (s - 100_000_000) * 0.02;
  return Math.min(d, 20_000_000);
}

export function incomeTaxOnBase(b: number) {
  if (b <= 0) return 0;
  const t: [number, number, number][] = [
    [14_000_000, 0.06, 0], [50_000_000, 0.15, 1_260_000], [88_000_000, 0.24, 5_760_000],
    [150_000_000, 0.35, 15_440_000], [300_000_000, 0.38, 19_940_000], [500_000_000, 0.4, 25_940_000],
    [1_000_000_000, 0.42, 35_940_000], [Infinity, 0.45, 65_940_000],
  ];
  for (const [limit, rate, ded] of t) if (b <= limit) return b * rate - ded;
  return 0;
}

export function taxCreditLimit(s: number) {
  if (s <= 33_000_000) return 740_000;
  if (s <= 70_000_000) return Math.max(740_000 - (s - 33_000_000) * 0.008, 660_000);
  if (s <= 120_000_000) return Math.max(660_000 - (s - 70_000_000) * 0.5, 500_000);
  return Math.max(500_000 - (s - 120_000_000) * 0.5, 200_000);
}

export function netPay(monthlyGross: number, mealFree: number, family: number) {
  const taxable = Math.max(0, monthlyGross - mealFree);
  const pensionBase = Math.min(Math.max(taxable, PENSION_MIN), PENSION_MAX);
  const pension = Math.floor((taxable > 0 ? pensionBase * RATES.pension : 0) / 10) * 10;
  const health = Math.floor((taxable * RATES.health) / 10) * 10;
  const ltc = Math.floor((health * RATES.ltc) / 10) * 10;
  const employ = Math.floor((taxable * RATES.employ) / 10) * 10;
  const annual = taxable * 12;
  const base = annual - earnedIncomeDeduction(annual) - 1_500_000 * family - (pension + health + ltc + employ) * 12;
  const tax0 = incomeTaxOnBase(base);
  const c = tax0 <= 1_300_000 ? tax0 * 0.55 : 715_000 + (tax0 - 1_300_000) * 0.3;
  const annualTax = Math.max(0, tax0 - Math.min(c, taxCreditLimit(annual)));
  const incomeTax = Math.floor(annualTax / 12 / 10) * 10;
  const localTax = Math.floor((incomeTax * 0.1) / 10) * 10;
  const total = pension + health + ltc + employ + incomeTax + localTax;
  return { pension, health, ltc, employ, incomeTax, localTax, total, net: monthlyGross - total };
}