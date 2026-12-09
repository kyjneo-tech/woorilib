"use client";

import { useState } from "react";
import { netPay, PENSION_MAX } from "@/lib/netpay";

const won = new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 0 });
const formatWon = (value: number) => `${won.format(Math.floor(value))}원`;
const num = (text: string) => (/^\d+$/.test(text) ? Number(text) : NaN);

export function NetPayCalculator() {
  const [gross, setGross] = useState("3000000");
  const [meal, setMeal] = useState("200000");
  const [family, setFamily] = useState("1");

  const g = num(gross.replace(/,/g, ""));
  const m = num(meal.replace(/,/g, ""));
  const f = num(family);
  const valid = g >= 500_000 && g <= 50_000_000 && m >= 0 && m <= 200_000 && m <= g && f >= 1 && f <= 10;
  const r = valid ? netPay(g, m, f) : null;

  return (
    <div className="calc">
      <div className="calc__inputs">
        <section className="panel" aria-labelledby="np-inputs">
          <div className="panel__head">
            <h2 id="np-inputs" className="panel__title">월급 정보</h2>
          </div>
          <div className="field-grid field-grid--2">
            <div className="field">
              <label className="field__label" htmlFor="np-gross">월 급여 (세전, 원)</label>
              <input id="np-gross" className="input" type="text" inputMode="numeric" autoComplete="off"
                value={gross} aria-invalid={gross !== "" && !(g >= 500_000 && g <= 50_000_000)}
                onChange={(event) => setGross(event.target.value.trim())} />
              <p className="field__hint">식대 등을 포함한 한 달 총 급여예요. 연봉이면 12로 나눠 넣어요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="np-meal">비과세 식대 (원)</label>
              <input id="np-meal" className="input" type="text" inputMode="numeric" autoComplete="off"
                value={meal} aria-invalid={meal !== "" && !(m >= 0 && m <= 200_000)}
                onChange={(event) => setMeal(event.target.value.trim())} />
              <p className="field__hint">월 20만 원까지 비과세예요. 없으면 0을 넣어요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="np-family">부양가족 수 (본인 포함)</label>
              <input id="np-family" className="input" type="text" inputMode="numeric" autoComplete="off"
                value={family} aria-invalid={family !== "" && !(f >= 1 && f <= 10)}
                onChange={(event) => setFamily(event.target.value.trim())} />
              <p className="field__hint">본인만이면 1이에요. 기본공제 대상 가족을 더해요.</p>
            </div>
          </div>
        </section>
      </div>

      <aside className="calc__result" aria-labelledby="np-result">
        <section className="panel panel--result">
          <h2 id="np-result" className="panel__title">예상 월 실수령액</h2>
          <div aria-live="polite" aria-atomic="true">
            {r ? (
              <>
                <p className="result__value">{formatWon(r.net)}</p>
                <p className="result__sub">공제 합계 {formatWon(r.total)} (세전 {formatWon(g)})</p>
                <ul className="result__list">
                  <li>국민연금 {formatWon(r.pension)}</li>
                  <li>건강보험 {formatWon(r.health)}</li>
                  <li>장기요양보험 {formatWon(r.ltc)}</li>
                  <li>고용보험 {formatWon(r.employ)}</li>
                  <li>소득세 {formatWon(r.incomeTax)}</li>
                  <li>지방소득세 {formatWon(r.localTax)}</li>
                </ul>
                {g - m > PENSION_MAX && <p className="result__note">국민연금은 기준소득월액 상한 {formatWon(PENSION_MAX)}까지만 계산해요.</p>}
              </>
            ) : (
              <p className="result__sub">월 급여(50만~5,000만 원), 비과세 식대(0~20만 원, 월급 이하), 부양가족 수(1~10)를 바르게 입력해 주세요.</p>
            )}
          </div>
          <p className="result__note">
            어림값이에요. 국세청 간이세액표가 아니라 연 환산 세법 계산을 쓰고 자녀세액공제 등은 넣지 않아서 실제 급여명세서와 몇천 원~몇만 원 차이가 날 수 있어요.
          </p>
        </section>
      </aside>
    </div>
  );
}