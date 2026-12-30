import { BRACKETS } from "./incometax";

export type GainAsset = "house" | "other";
export type GainInput = {
  sale: number; // 양도가액
  cost: number; // 취득가액
  expense: number; // 기타 필요경비
  holdYears: number; // 보유 만 연수
  resYears: number; // 거주 만 연수(1세대 1주택만)
  asset: GainAsset;
  oneHouse: boolean; // 1세대 1주택 비과세 요건 충족
};

const HIGH_PRICE = 1_200_000_000; // 소득세법 제89조 제1항 제3호 고가주택 기준
const BASIC = 2_500_000; // 소득세법 제103조 기본공제

/** 소득세법 제95조 제2항 표1 (1세대 1주택 외) */
export function table1Rate(hold: number) {
  if (hold < 3) return 0;
  return Math.min(0.06 + 0.02 * (hold - 3), 0.3);
}
/** 표2 보유기간 공제율 */
export function holdRate2(hold: number) {
  if (hold < 3) return 0;
  return Math.min(0.12 + 0.04 * (hold - 3), 0.4);
}
/** 표2 거주기간 공제율(보유 3년 이상에 한정, 2년 이상 3년 미만은 8%) */
export function resRate2(res: number) {
  if (res < 2) return 0;
  if (res < 3) return 0.08;
  return Math.min(0.12 + 0.04 * (res - 3), 0.4);
}

export function shortRate(hold: number, asset: GainAsset) {
  if (hold >= 2) return 0;
  const house = asset === "house";
  if (hold >= 1) return house ? 0.6 : 0.4;
  return house ? 0.7 : 0.5;
}

export function capitalGainTax(i: GainInput) {
  const gain = Math.max(i.sale - i.cost - i.expense, 0);
  const high = i.oneHouse && i.sale > HIGH_PRICE;
  const exempt = i.oneHouse && i.sale <= HIGH_PRICE;
  const taxableGain = exempt ? 0 : high ? Math.floor((gain * (i.sale - HIGH_PRICE)) / i.sale) : gain;
  let ltsdRate = 0;
  if (i.holdYears >= 3) {
    ltsdRate = i.oneHouse && i.resYears >= 2 ? holdRate2(i.holdYears) + resRate2(i.resYears) : table1Rate(i.holdYears);
  }
  const ltsd = Math.floor(taxableGain * ltsdRate);
  const income = taxableGain - ltsd;
  const basic = Math.min(BASIC, income);
  const base = Math.max(income - basic, 0);
  const flat = shortRate(i.holdYears, i.asset);
  let tax = 0;
  let rate = 0;
  if (base > 0) {
    if (flat > 0) {
      rate = flat;
      tax = Math.floor(base * flat);
    } else {
      const b = BRACKETS.find((x) => base <= x.upTo) ?? BRACKETS[BRACKETS.length - 1];
      rate = b.rate;
      tax = Math.max(Math.floor(base * b.rate - b.deduction), 0);
    }
  }
  tax = Math.floor(tax / 10) * 10;
  const local = Math.floor((tax * 0.1) / 10) * 10;
  return { gain, high, exempt, taxableGain, ltsdRate, ltsd, income, basic, base, rate, flat, tax, local };
}