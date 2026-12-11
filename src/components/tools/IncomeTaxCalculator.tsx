"use client";

import { useState } from "react";
import { calcIncomeTax } from "@/lib/incometax";

const won = new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 0 });
const formatWon = (value: number) => `${won.format(Math.floor(value))}원`;
const num = (text: string) => (/^\d+$/.test(text.replace(/,/g, "")) ? Number(text.replace(/,/g, "")) : NaN);

export function IncomeTaxCalculator() {
  const [revenue, setRevenue] = useState("36000000");
  const [expense, setExpense] = useState("10000000");
  const [deduction, setDeduction] = useState("1500000");
  const [credit, setCredit] = useState("70000");
  const [prepaid, setPrepaid] = useState("1080000");

  const v = [revenue, expense, deduction, credit, prepaid].map(num);
  const valid = v.every((n) => n >= 0 && n <= 100_000_000_000) && v[0] > 0;
  const r = valid ? calcIncomeTax({ revenue: v[0], expense: v[1], deduction: v[2], credit: v[3], prepaid: v[4] }) : null;
  const fields: [string, string, string, (s: string) => void, string][] = [
    ["it-rev", "1년 총수입금액 (원)", revenue, setRevenue, "세전으로 받은 금액을 모두 더해요."],
    ["it-exp", "필요경비 (원)", expense, setExpense, "장부·증빙으로 쓴 비용이에요. 경비율로 계산하면 수입 × 경비율을 넣어요."],
    ["it-ded", "종합소득공제 합계 (원)", deduction, setDeduction, "기본공제(1인 150만 원), 국민연금·건강보험료 등을 더해요."],
    ["it-cre", "세액공제·감면 합계 (원)", credit, setCredit, "표준세액공제 7만 원, 자녀세액공제 등이에요. 해당 없으면 0."],
    ["it-pre", "이미 낸 소득세 (원)", prepaid, setPrepaid, "3.3% 원천징수라면 총수입 × 3%예요. 지방소득세는 빼요."],
  ];

  return (
    <div className="calc">
      <div className="calc__inputs">
        <section className="panel" aria-labelledby="it-inputs">
          <div className="panel__head">
            <h2 id="it-inputs" className="panel__title">1년 소득 정보</h2>
          </div>
          <div className="field-grid field-grid--2">
            {fields.map(([id, label, value, set, hint]) => (
              <div className="field" key={id}>
                <label className="field__label" htmlFor={id}>{label}</label>
                <input id={id} className="input" type="text" inputMode="numeric" autoComplete="off"
                  value={value} aria-invalid={!(num(value) >= 0)} onChange={(e) => set(e.target.value.trim())} />
                <p className="field__hint">{hint}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
      <aside className="calc__result" aria-labelledby="it-result">
        <section className="panel panel--result">
          <h2 id="it-result" className="panel__title">{r ? (r.balance > 0 ? "추가로 낼 소득세" : "돌려받을 소득세") : "예상 결과"}</h2>
          <div aria-live="polite" aria-atomic="true">
            {r ? (
              <>
                <p className="result__value">{formatWon(Math.abs(r.balance))}</p>
                <p className="result__sub">결정세액 {formatWon(r.determined)} − 이미 낸 세금 {formatWon(v[4])}</p>
                <ul className="result__list">
                  <li>소득금액 {formatWon(r.income)}</li>
                  <li>과세표준 {formatWon(r.base)} (적용 세율 {Math.round(r.rate * 100)}%)</li>
                  <li>산출세액 {formatWon(r.computed)}</li>
                  <li>지방소득세(결정세액의 10%) {formatWon(r.local)}</li>
                  <li>총수입 대비 실효세율 {(r.effective * 100).toFixed(1)}%</li>
                </ul>
              </>
            ) : (
              <p className="result__sub">총수입금액을 1원 이상 넣고, 모든 칸에 숫자만 입력해 주세요.</p>
            )}
          </div>
          <p className="result__note">
            어림 계산이에요. 다른 소득 합산, 기장 여부, 가산세, 기납부 지방소득세는 반영하지 않았어요. 실제 신고는 홈택스에서 확인해요.
          </p>
        </section>
      </aside>
    </div>
  );
}
