"use client";

import { useState } from "react";
import { PENSION_LIMITS, STABILITY_RATES, socialInsurance } from "@/lib/socialInsurance";

const won = new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 0 });
const formatWon = (value: number) => `${won.format(Math.floor(value))}원`;
const num = (text: string) => (/^\d+$/.test(text) ? Number(text) : NaN);
const dec = (text: string) => (/^\d+(\.\d+)?$/.test(text) ? Number(text) : NaN);

export function SocialInsuranceCalculator() {
  const [pay, setPay] = useState("3000000");
  const [meal, setMeal] = useState("200000");
  const [period, setPeriod] = useState<"first" | "second">("second");
  const [stability, setStability] = useState("0.0025");
  const [accident, setAccident] = useState("1.47");

  const g = num(pay.replace(/,/g, ""));
  const m = num(meal.replace(/,/g, ""));
  const a = dec(accident);
  const valid = g >= 500_000 && g <= 30_000_000 && m >= 0 && m <= 200_000 && m <= g && a >= 0 && a <= 20;
  const base = valid ? g - m : 0;
  const r = valid ? socialInsurance(base, period, Number(stability), a / 100) : null;
  const lim = PENSION_LIMITS[period];

  return (
    <div className="calc">
      <div className="calc__inputs">
        <section className="panel" aria-labelledby="si-inputs">
          <div className="panel__head">
            <h2 id="si-inputs" className="panel__title">월급과 회사 조건</h2>
          </div>
          <div className="field-grid field-grid--2">
            <div className="field">
              <label className="field__label" htmlFor="si-pay">월 급여 (세전, 원)</label>
              <input id="si-pay" className="input" type="text" inputMode="numeric" autoComplete="off"
                value={pay} aria-invalid={pay !== "" && !(g >= 500_000 && g <= 30_000_000)}
                onChange={(event) => setPay(event.target.value.trim())} />
              <p className="field__hint">상여금을 매달 나눠 받는다면 합친 금액을 넣어요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="si-meal">비과세 식대 (원)</label>
              <input id="si-meal" className="input" type="text" inputMode="numeric" autoComplete="off"
                value={meal} aria-invalid={meal !== "" && !(m >= 0 && m <= 200_000)}
                onChange={(event) => setMeal(event.target.value.trim())} />
              <p className="field__hint">월 20만 원까지 비과세예요. 없으면 0을 넣어요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="si-period">국민연금 적용 시기</label>
              <select id="si-period" className="select" value={period} onChange={(e) => setPeriod(e.target.value as "first" | "second")}>
                <option value="second">{PENSION_LIMITS.second.label} (상한 659만 원)</option>
                <option value="first">{PENSION_LIMITS.first.label} (상한 637만 원)</option>
              </select>
              <p className="field__hint">기준소득월액 상·하한이 7월에 바뀌어요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="si-stab">회사 규모 (고용안정·직능 요율)</label>
              <select id="si-stab" className="select" value={stability} onChange={(e) => setStability(e.target.value)}>
                {STABILITY_RATES.map((s) => (
                  <option key={s.value} value={s.value}>{s.label}</option>
                ))}
              </select>
              <p className="field__hint">사업주만 내는 보험료예요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="si-acc">산재보험 요율 (%)</label>
              <input id="si-acc" className="input" type="text" inputMode="decimal" autoComplete="off"
                value={accident} aria-invalid={accident !== "" && !(a >= 0 && a <= 20)}
                onChange={(event) => setAccident(event.target.value.trim())} />
              <p className="field__hint">업종마다 달라요. 모르면 전 업종 평균 1.47%로 어림해요.</p>
            </div>
          </div>
        </section>
      </div>

      <aside className="calc__result" aria-labelledby="si-result">
        <section className="panel panel--result">
          <h2 id="si-result" className="panel__title">월 4대보험료</h2>
          <div aria-live="polite" aria-atomic="true">
            {r ? (
              <>
                <p className="result__value">근로자 {formatWon(r.worker)}</p>
                <p className="result__sub">사업주 {formatWon(r.employer)} · 합계 {formatWon(r.worker + r.employer)}</p>
                <table>
                  <thead>
                    <tr><th>보험</th><th>근로자</th><th>사업주</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>국민연금</td><td>{formatWon(r.pensionW)}</td><td>{formatWon(r.pensionE)}</td></tr>
                    <tr><td>건강보험</td><td>{formatWon(r.healthW)}</td><td>{formatWon(r.healthE)}</td></tr>
                    <tr><td>장기요양</td><td>{formatWon(r.ltcW)}</td><td>{formatWon(r.ltcE)}</td></tr>
                    <tr><td>고용보험</td><td>{formatWon(r.employW)}</td><td>{formatWon(r.employE)}</td></tr>
                    <tr><td>산재보험</td><td>0원</td><td>{formatWon(r.accidentE)}</td></tr>
                  </tbody>
                </table>
                <p className="result__sub">국민연금 기준소득월액 {formatWon(r.pensionBase)}</p>
                {base > lim.max && <p className="result__note">월 보수가 상한 {formatWon(lim.max)}보다 커서 국민연금은 상한까지만 계산했어요.</p>}
                {base < lim.min && <p className="result__note">월 보수가 하한 {formatWon(lim.min)}보다 작아 국민연금은 하한 기준으로 계산했어요.</p>}
              </>
            ) : (
              <p className="result__sub">월 급여(50만~3,000만 원), 비과세 식대(0~20만 원, 월급 이하), 산재 요율(0~20%)을 바르게 입력해 주세요.</p>
            )}
          </div>
          <p className="result__note">
            10원 미만을 버린 어림값이에요. 실제 고지서는 회사가 신고한 보수월액과 기준소득월액, 업종별 요율에 따라 달라요.
          </p>
        </section>
      </aside>
    </div>
  );
}
