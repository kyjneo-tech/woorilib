"use client";

import { useState } from "react";

const won = new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 0 });
const formatWon = (value: number) => `${won.format(Math.floor(value))}원`;
const num = (text: string) => (/^\d+$/.test(text.replace(/,/g, "")) ? Number(text.replace(/,/g, "")) : NaN);

const RELATIONS: [string, number][] = [
  ["배우자", 600_000_000],
  ["직계존속(부모·조부모)에게서 받음 (성인 자녀)", 50_000_000],
  ["직계존속에게서 받음 (미성년 자녀)", 20_000_000],
  ["직계비속(자녀·손주)에게 줌", 50_000_000],
  ["기타 친족(형제·삼촌 등)", 10_000_000],
  ["남(친족 아님)", 0],
];

export function taxOf(base: number) {
  if (base <= 0) return 0;
  if (base <= 100_000_000) return Math.floor(base * 0.1);
  if (base <= 500_000_000) return Math.floor(base * 0.2) - 10_000_000;
  if (base <= 1_000_000_000) return Math.floor(base * 0.3) - 60_000_000;
  if (base <= 3_000_000_000) return Math.floor(base * 0.4) - 160_000_000;
  return Math.floor(base * 0.5) - 460_000_000;
}

function rateOf(base: number) {
  if (base <= 100_000_000) return "10%";
  if (base <= 500_000_000) return "20%";
  if (base <= 1_000_000_000) return "30%";
  if (base <= 3_000_000_000) return "40%";
  return "50%";
}

export function GiftTaxCalculator() {
  const [idx, setIdx] = useState("1");
  const [gift, setGift] = useState("100000000");
  const [debt, setDebt] = useState("0");
  const [prior, setPrior] = useState("0");
  const [priorTax, setPriorTax] = useState("0");
  const [marriage, setMarriage] = useState("0");

  const g = num(gift);
  const d = num(debt);
  const p = num(prior);
  const pt = num(priorTax);
  const m = num(marriage);
  const ok = g > 0 && d >= 0 && p >= 0 && pt >= 0 && m >= 0 && g <= 100_000_000_000 && p <= 100_000_000_000;
  const limit = RELATIONS[Number(idx)][1];
  const marriageDeduction = ok ? Math.min(m, 100_000_000) : 0;
  const exemption = ok ? Math.min(limit, g + p - d) : 0;
  const base = ok ? Math.max(0, g + p - d - limit - marriageDeduction) : 0;
  const calc = taxOf(base);
  const afterPrior = Math.max(0, calc - (ok ? pt : 0));
  const reportCredit = Math.floor(afterPrior * 0.03);
  const payable = afterPrior - reportCredit;

  return (
    <div className="calc">
      <div className="calc__inputs">
        <section className="panel" aria-labelledby="gift-inputs">
          <div className="panel__head">
            <h2 id="gift-inputs" className="panel__title">증여 내용 입력</h2>
          </div>
          <div className="field-grid field-grid--2">
            <div className="field">
              <label className="field__label" htmlFor="gift-rel">받는 사람과의 관계</label>
              <select id="gift-rel" className="input" value={idx} onChange={(e) => setIdx(e.target.value)}>
                {RELATIONS.map(([name, v], i) => (
                  <option key={name} value={String(i)}>{name} (공제 {won.format(v / 10000)}만 원)</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="gift-amount">이번에 받은 재산 (원)</label>
              <input id="gift-amount" className="input" type="text" inputMode="numeric" autoComplete="off" value={gift} aria-invalid={!(g > 0)} onChange={(e) => setGift(e.target.value.trim())} />
              <p className="field__hint">증여일 기준 시가예요. 현금이면 받은 금액 그대로예요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="gift-debt">같이 넘어온 빚 (원)</label>
              <input id="gift-debt" className="input" type="text" inputMode="numeric" autoComplete="off" value={debt} aria-invalid={!(d >= 0)} onChange={(e) => setDebt(e.target.value.trim())} />
              <p className="field__hint">전세보증금·대출을 같이 떠안는 부담부증여일 때만 넣어요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="gift-prior">최근 10년 안에 같은 사람에게 받은 재산 (원)</label>
              <input id="gift-prior" className="input" type="text" inputMode="numeric" autoComplete="off" value={prior} aria-invalid={!(p >= 0)} onChange={(e) => setPrior(e.target.value.trim())} />
              <p className="field__hint">부모님은 아버지·어머니를 한 사람으로 묶어 합산해요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="gift-prior-tax">그때 이미 낸 증여세 (원)</label>
              <input id="gift-prior-tax" className="input" type="text" inputMode="numeric" autoComplete="off" value={priorTax} aria-invalid={!(pt >= 0)} onChange={(e) => setPriorTax(e.target.value.trim())} />
            </div>
            <div className="field">
              <label className="field__label" htmlFor="gift-marriage">혼인·출산 증여재산공제 적용액 (원)</label>
              <input id="gift-marriage" className="input" type="text" inputMode="numeric" autoComplete="off" value={marriage} aria-invalid={!(m >= 0)} onChange={(e) => setMarriage(e.target.value.trim())} />
              <p className="field__hint">직계존속에게 받은 돈에 한해 최대 1억 원까지예요. 해당 없으면 0.</p>
            </div>
          </div>
        </section>
      </div>
      <aside className="calc__result" aria-labelledby="gift-result">
        <section className="panel panel--result">
          <h2 id="gift-result" className="panel__title">예상 증여세</h2>
          <div aria-live="polite" aria-atomic="true">
            {ok ? (
              <>
                <p className="result__value">{formatWon(payable)}</p>
                <ul className="result__list">
                  <li>증여재산 합계(10년 합산, 빚 차감) {formatWon(Math.max(0, g + p - d))}</li>
                  <li>증여재산공제 {formatWon(exemption)}{marriageDeduction > 0 ? ` + 혼인·출산 ${formatWon(marriageDeduction)}` : ""}</li>
                  <li>과세표준 {formatWon(base)} (세율 {rateOf(base)})</li>
                  <li>산출세액 {formatWon(calc)}</li>
                  <li>기납부 증여세 차감 후 {formatWon(afterPrior)}</li>
                  <li>신고세액공제 3% {formatWon(reportCredit)}</li>
                </ul>
              </>
            ) : (
              <p className="result__sub">받은 재산을 1원 이상 숫자만 입력해 주세요.</p>
            )}
          </div>
          <p className="result__note">
            어림 계산이에요. 가산세, 부동산·주식 평가, 창업자금 특례, 증여 시기별 합산 세부 규정은 반영하지 않았어요. 신고 전 홈택스나 세무사에게 확인해요.
          </p>
        </section>
      </aside>
    </div>
  );
}
