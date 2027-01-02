// 상속세 계산 로직 (상속세 및 증여세법 제18~22조, 제26조)
// 근거: 기초공제 2억(제18조), 배우자공제 5억~30억(제19조), 그 밖의 인적공제 자녀 1명 5천만원(제20조),
// 일괄공제 5억(제21조), 금융재산공제(제22조), 세율 10~50%(제26조)

export type Bracket = { upTo: number; rate: number; deduction: number };

export const INHERITANCE_RATES: Bracket[] = [
  { upTo: 100_000_000, rate: 0.1, deduction: 0 },
  { upTo: 500_000_000, rate: 0.2, deduction: 10_000_000 },
  { upTo: 1_000_000_000, rate: 0.3, deduction: 60_000_000 },
  { upTo: 3_000_000_000, rate: 0.4, deduction: 160_000_000 },
  { upTo: Infinity, rate: 0.5, deduction: 460_000_000 },
];

export type SpouseMode = "none" | "with" | "alone";

export type InheritanceInput = {
  estate: number; // 상속재산 평가액
  priorGift: number; // 가산하는 사전증여재산(상속인 10년, 그 밖 5년)
  debt: number; // 공과금·장례비·채무
  netFinancial: number; // 순금융재산
  children: number; // 자녀 수
  spouse: SpouseMode; // 배우자 없음 / 배우자와 자녀가 함께 상속 / 배우자 단독 상속
  spouseShare: number; // 배우자가 실제 상속받은 금액
};

const fl = (x: number) => Math.floor(x);

export function financialDeduction(net: number) {
  if (net <= 0) return 0;
  if (net <= 20_000_000) return net;
  return Math.min(200_000_000, Math.max(20_000_000, fl(net * 0.2)));
}

export function calcInheritance(i: InheritanceInput) {
  const taxable = Math.max(0, i.estate + i.priorGift - i.debt); // 상속세 과세가액
  const basic = 200_000_000 + 50_000_000 * i.children; // 기초공제 + 자녀공제
  const lump = i.spouse === "alone" ? basic : Math.max(basic, 500_000_000);
  const lumpUsed = lump === basic && basic > 500_000_000 ? "기초·인적공제 합계" : i.spouse === "alone" ? "기초·인적공제 합계(배우자 단독 상속은 일괄공제 불가)" : "일괄공제 5억원";

  let spouseDeduction = 0;
  let spouseLimit = 0;
  if (i.spouse !== "none") {
    const legalShare = 1.5 / (1.5 + Math.max(1, i.children)); // 배우자 1.5 : 자녀 1인당 1
    spouseLimit = Math.min(3_000_000_000, fl(taxable * legalShare));
    const actual = i.spouse === "alone" ? Math.max(0, i.estate - i.debt) : Math.max(0, i.spouseShare);
    spouseDeduction = actual < 500_000_000 ? 500_000_000 : Math.min(actual, spouseLimit);
  }
  const financial = financialDeduction(i.netFinancial);
  const totalDeduction = lump + spouseDeduction + financial;
  const base = Math.max(0, taxable - totalDeduction);
  const b = INHERITANCE_RATES.find((x) => base <= x.upTo) ?? INHERITANCE_RATES[INHERITANCE_RATES.length - 1];
  const tax = base > 0 ? fl(base * b.rate) - b.deduction : 0;
  return { taxable, basic, lump, lumpUsed, spouseDeduction, spouseLimit, financial, totalDeduction, base, rate: b.rate, tax };
}
