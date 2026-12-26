"use client";

import { useState } from "react";

const won = new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 0 });
const formatWon = (value: number) => `${won.format(Math.round(value))}원`;
const digits = (text: string) => text.replace(/,/g, "").trim();
const isInt = (text: string) => text.trim() === "" || /^\d{1,12}$/.test(digits(text));
const toNum = (text: string) => (text.trim() === "" || !isInt(text) ? 0 : Number(digits(text)));

export const DEDUCTION_CAP = 20_000_000;

export function earnedDeduction(gross: number) {
  const s = Math.max(gross, 0);
  let raw: number;
  let band: string;
  if (s <= 5_000_000) {
    raw = Math.floor(s * 0.7);
    band = "500만원 이하: 총급여액의 70%";
  } else if (s <= 15_000_000) {
    raw = 3_500_000 + Math.floor((s - 5_000_000) * 0.4);
    band = "500만원 초과 1,500만원 이하: 350만원 + 500만원 초과분의 40%";
  } else if (s <= 45_000_000) {
    raw = 7_500_000 + Math.floor((s - 15_000_000) * 0.15);
    band = "1,500만원 초과 4,500만원 이하: 750만원 + 1,500만원 초과분의 15%";
  } else if (s <= 100_000_000) {
    raw = 12_000_000 + Math.floor((s - 45_000_000) * 0.05);
    band = "4,500만원 초과 1억원 이하: 1,200만원 + 4,500만원 초과분의 5%";
  } else {
    raw = 14_750_000 + Math.floor((s - 100_000_000) * 0.02);
    band = "1억원 초과: 1,475만원 + 1억원 초과분의 2%";
  }
  const deduction = Math.min(raw, DEDUCTION_CAP);
  return { gross: s, band, raw, deduction, capped: raw > DEDUCTION_CAP, income: s - deduction };
}

export function EarnedIncomeDeductionCalculator() {
  const [annual, setAnnual] = useState("");
  const [nontax, setNontax] = useState("");

  const a = toNum(annual);
  const n = toNum(nontax);
  const bad = !isInt(annual) || !isInt(nontax);
  const gross = Math.max(a - n, 0);
  const r = earnedDeduction(gross);
  const rate = gross > 0 ? ((r.deduction / gross) * 100).toFixed(1) : "0.0";

  return (
    <div className="calc">
      <div className="calc__inputs">
        <section className="panel" aria-labelledby="ed-inputs">
          <div className="panel__head">
            <h2 id="ed-inputs" className="panel__title">연간 급여 입력</h2>
          </div>
          <p className="field__hint" style={{ marginBottom: 12 }}>
            2026년 1월부터 12월까지 받은 급여예요. 상여금·수당을 포함하고, 쉼표는 있어도 없어도 돼요.
          </p>
          <div className="field-grid field-grid--2">
            <div className="field">
              <label className="field__label" htmlFor="ed-annual">연간 근로소득 (원)</label>
              <input id="ed-annual" className="input" type="text" inputMode="numeric" autoComplete="off" placeholder="예: 33800000" value={annual} aria-invalid={!isInt(annual)} onChange={(e) => setAnnual(e.target.value)} />
              <p className="field__hint">원천징수영수증의 총 급여, 세금 떼기 전 금액이에요. 월급에 12를 곱하고 상여를 더해요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="ed-nontax">비과세 소득 연간 합계 (원)</label>
              <input id="ed-nontax" className="input" type="text" inputMode="numeric" autoComplete="off" placeholder="없으면 비워 두세요" value={nontax} aria-invalid={!isInt(nontax)} onChange={(e) => setNontax(e.target.value)} />
              <p className="field__hint">식대 월 20만원, 자가운전보조금 월 20만원처럼 세금이 붙지 않는 급여예요. 급여명세서의 비과세 항목을 더해 주세요.</p>
            </div>
          </div>
          {bad ? <p className="result__sub">숫자만 입력해 주세요. 소수점이나 글자는 계산하지 않아요.</p> : null}
          {n > a && a > 0 ? <p className="result__sub">비과세 소득이 연간 근로소득보다 커서 총급여액을 0원으로 계산했어요.</p> : null}
        </section>
      </div>
      <aside className="calc__result" aria-labelledby="ed-result">
        <section className="panel panel--result">
          <h2 id="ed-result" className="panel__title">예상 근로소득금액</h2>
          <div aria-live="polite" aria-atomic="true">
            <p className="result__value">{formatWon(r.income)}</p>
            <ul className="result__list">
              <li>총급여액(연간 근로소득 − 비과세) {formatWon(r.gross)}</li>
              <li>적용 구간 {gross > 0 ? r.band : "급여를 넣으면 보여 줘요"}</li>
              <li>근로소득공제 {formatWon(r.deduction)} (총급여액의 약 {rate}%)</li>
              <li>근로소득금액 = {formatWon(r.gross)} − {formatWon(r.deduction)}</li>
            </ul>
            {r.capped ? <p className="result__sub">계산값 {formatWon(r.raw)}이 한도 2,000만원을 넘어 2,000만원만 공제했어요.</p> : null}
          </div>
          <p className="result__note">
            참고용 어림값이에요. 근로소득금액은 이 뒤에 인적공제·4대보험료·특별소득공제를 더 빼서 과세표준이 돼요. 소득세와 지방소득세까지 보려면 소득세 계산기를 함께 써 주세요.
          </p>
        </section>
      </aside>
    </div>
  );
}
