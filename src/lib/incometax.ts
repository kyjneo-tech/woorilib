export type Bracket = { upTo: number; rate: number; deduction: number };

/** 종합소득세 기본세율(소득세법 제55조, 2023년 이후 귀속분 동일) */
export const BRACKETS: Bracket[] = [
  { upTo: 14_000_000, rate: 0.06, deduction: 0 },
  { upTo: 50_000_000, rate: 0.15, deduction: 1_260_000 },
  { upTo: 88_000_000, rate: 0.24, deduction: 5_760_000 },
  { upTo: 150_000_000, rate: 0.35, deduction: 15_440_000 },
  { upTo: 300_000_000, rate: 0.38, deduction: 19_940_000 },
  { upTo: 500_000_000, rate: 0.4, deduction: 25_940_000 },
  { upTo: 1_000_000_000, rate: 0.42, deduction: 35_940_000 },
  { upTo: Infinity, rate: 0.45, deduction: 65_940_000 },
];

export type IncomeTaxInput = {
  revenue: number; // 총수입금액
  expense: number; // 필요경비
  deduction: number; // 종합소득공제 합계
  credit: number; // 세액공제·감면 합계
  prepaid: number; // 이미 낸 소득세(원천징수 3% 등)
};

export type IncomeTaxResult = {
  income: number;
  base: number;
  rate: number;
  computed: number;
  determined: number;
  local: number;
  balance: number; // 양수=추가 납부, 음수=환급 (소득세 기준)
  effective: number;
};

const floor10 = (n: number) => Math.floor(n / 10) * 10;

export function bracketFor(base: number): Bracket {
  return BRACKETS.find((b) => base <= b.upTo) ?? BRACKETS[BRACKETS.length - 1];
}

export function calcIncomeTax(i: IncomeTaxInput): IncomeTaxResult {
  const income = Math.max(0, i.revenue - i.expense);
  const base = Math.max(0, income - i.deduction);
  const b = bracketFor(base);
  const computed = base > 0 ? Math.floor(base * b.rate - b.deduction) : 0;
  const determined = Math.max(0, computed - i.credit);
  const local = floor10(determined * 0.1);
  const balance = determined - i.prepaid;
  return { income, base, rate: b.rate, computed, determined, local, balance, effective: i.revenue > 0 ? determined / i.revenue : 0 };
}
