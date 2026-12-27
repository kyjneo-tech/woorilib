// 2026년 4대보험 (근로자·사업주 부담). 기준: 국민연금법 부칙, 보건복지부 고시 제2026-31호, 건강보험료율 7.19%, 장기요양 0.9448%(건강보험료의 13.14%)
export const SI_RATES = {
  pensionWorker: 0.0475,
  pensionEmployer: 0.0475,
  healthWorker: 0.03595,
  healthEmployer: 0.03595,
  ltcOfHealth: 0.1314,
  employWorker: 0.009,
  employEmployer: 0.009,
};

export const PENSION_LIMITS = {
  first: { label: "2026년 1~6월분", min: 400_000, max: 6_370_000 },
  second: { label: "2026년 7월~2027년 6월분", min: 410_000, max: 6_590_000 },
} as const;

export const STABILITY_RATES = [
  { value: "0.0025", label: "상시근로자 150명 미만 (0.25%)" },
  { value: "0.0045", label: "150명 이상·우선지원대상기업 (0.45%)" },
  { value: "0.0065", label: "150명 이상 1,000명 미만·우선지원대상 아님 (0.65%)" },
  { value: "0.0085", label: "1,000명 이상·국가·지방자치단체 (0.85%)" },
];

const f10 = (v: number) => Math.floor(v / 10) * 10;

export function socialInsurance(
  monthlyPay: number,
  period: "first" | "second",
  stability: number,
  accident: number,
) {
  const lim = PENSION_LIMITS[period];
  const pensionBase = monthlyPay > 0 ? Math.min(Math.max(monthlyPay, lim.min), lim.max) : 0;
  const pensionW = f10(pensionBase * SI_RATES.pensionWorker);
  const pensionE = f10(pensionBase * SI_RATES.pensionEmployer);
  const healthW = f10(monthlyPay * SI_RATES.healthWorker);
  const healthE = f10(monthlyPay * SI_RATES.healthEmployer);
  const ltcW = f10(healthW * SI_RATES.ltcOfHealth);
  const ltcE = f10(healthE * SI_RATES.ltcOfHealth);
  const employW = f10(monthlyPay * SI_RATES.employWorker);
  const employE = f10(monthlyPay * (SI_RATES.employEmployer + stability));
  const accidentE = f10(monthlyPay * accident);
  const worker = pensionW + healthW + ltcW + employW;
  const employer = pensionE + healthE + ltcE + employE + accidentE;
  return { pensionBase, pensionW, pensionE, healthW, healthE, ltcW, ltcE, employW, employE, accidentE, worker, employer };
}
