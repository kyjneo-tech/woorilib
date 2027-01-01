// 종합부동산세법(2026년 귀속분, 2026. 6. 1. 과세기준일) 주택분 계산 로직
// 근거: 종합부동산세법 제8조·제9조, 농어촌특별세법 제5조, 국세청 2026년 종합부동산세 요약표

export type Bracket = { upTo: number; rate: number; deduction: number };

// 2주택 이하(개인) — 과세표준 구간별 세율과 누진공제액
export const RATES_UP_TO_2: Bracket[] = [
  { upTo: 300_000_000, rate: 0.005, deduction: 0 },
  { upTo: 600_000_000, rate: 0.007, deduction: 600_000 },
  { upTo: 1_200_000_000, rate: 0.01, deduction: 2_400_000 },
  { upTo: 2_500_000_000, rate: 0.013, deduction: 6_000_000 },
  { upTo: 5_000_000_000, rate: 0.015, deduction: 11_000_000 },
  { upTo: 9_400_000_000, rate: 0.02, deduction: 36_000_000 },
  { upTo: Infinity, rate: 0.027, deduction: 101_800_000 },
];

// 3주택 이상(개인)
export const RATES_3_PLUS: Bracket[] = [
  { upTo: 300_000_000, rate: 0.005, deduction: 0 },
  { upTo: 600_000_000, rate: 0.007, deduction: 600_000 },
  { upTo: 1_200_000_000, rate: 0.01, deduction: 2_400_000 },
  { upTo: 2_500_000_000, rate: 0.02, deduction: 14_400_000 },
  { upTo: 5_000_000_000, rate: 0.03, deduction: 39_400_000 },
  { upTo: 9_400_000_000, rate: 0.04, deduction: 89_400_000 },
  { upTo: Infinity, rate: 0.05, deduction: 183_400_000 },
];

export function ageRate(age: number) {
  if (age >= 70) return 0.4;
  if (age >= 65) return 0.3;
  if (age >= 60) return 0.2;
  return 0;
}

export function holdRate(years: number) {
  if (years >= 15) return 0.5;
  if (years >= 10) return 0.4;
  if (years >= 5) return 0.2;
  return 0;
}

export type JongbuInput = {
  total: number; // 공시가격 합계(원)
  oneHouse: boolean; // 1세대 1주택자
  threePlus: boolean; // 3주택 이상(1세대 1주택이면 무시)
  age: number; // 만 나이
  holdYears: number; // 보유기간(년)
  propertyTaxCredit: number; // 공제할 재산세액(원)
};

const mul = (x: number, r: number) => Math.floor(Math.round(x * r * 100) / 100);

export function calcJongbu(i: JongbuInput) {
  const exemption = i.oneHouse ? 1_200_000_000 : 900_000_000;
  const base = mul(Math.max(0, i.total - exemption), 0.6);
  const table = !i.oneHouse && i.threePlus ? RATES_3_PLUS : RATES_UP_TO_2;
  const b = table.find((x) => base <= x.upTo) ?? table[table.length - 1];
  const gross = base > 0 ? mul(base, b.rate) - b.deduction : 0;
  const afterProperty = Math.max(0, gross - Math.max(0, i.propertyTaxCredit));
  const a = i.oneHouse ? ageRate(i.age) : 0;
  const h = i.oneHouse ? holdRate(i.holdYears) : 0;
  const creditRate = Math.min(0.8, a + h);
  const creditAmount = mul(afterProperty, creditRate);
  const jongbu = afterProperty - creditAmount;
  const nongteuk = mul(jongbu, 0.2);
  return { exemption, base, rate: b.rate, gross, afterProperty, ageRate: a, holdRate: h, creditRate, creditAmount, jongbu, nongteuk, total: jongbu + nongteuk };
}
