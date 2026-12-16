"use client";

import { useState } from "react";

const won = new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 0 });
const formatWon = (value: number) => `${won.format(Math.floor(value))}원`;
const num = (text: string) => (/^\d+$/.test(text.replace(/,/g, "")) ? Number(text.replace(/,/g, "")) : NaN);

export const HEALTH_RATE = 0.0719; // 2026 건강보험료율(직장 노사 합계)
export const LTC_RATE = 0.1314; // 2026 장기요양보험료율(건강보험료 대비)

export function healthPremium(monthly: number) {
  const health = Math.floor((monthly * HEALTH_RATE) / 2 / 10) * 10;
  const ltc = Math.floor((health * LTC_RATE) / 10) * 10;
  return { health, ltc };
}

export function HealthInsuranceCalculator() {
  const [salary, setSalary] = useState("3500000");
  const [free, setFree] = useState("0");
  const [kind, setKind] = useState("0");

  const s = num(salary);
  const f = num(free);
  const ok = s > 0 && s <= 1_000_000_000 && f >= 0 && f <= s;
  const base = ok ? s - f : 0;
  const { health, ltc } = healthPremium(base);
  const mine = health + ltc;
  const company = kind === "0" ? mine : 0;
  const pension = ok ? Math.floor((Math.min(Math.max(base, 400000), 6370000) * 0.0475) / 10) * 10 : 0;

  return (
    <div className="calc">
      <div className="calc__inputs">
        <section className="panel" aria-labelledby="hi-inputs">
          <div className="panel__head">
            <h2 id="hi-inputs" className="panel__title">월 보수 입력</h2>
          </div>
          <div className="field-grid field-grid--2">
            <div className="field">
              <label className="field__label" htmlFor="hi-salary">월 총급여 (원)</label>
              <input id="hi-salary" className="input" type="text" inputMode="numeric" autoComplete="off" value={salary} aria-invalid={!(s > 0)} onChange={(e) => setSalary(e.target.value.trim())} />
              <p className="field__hint">세금 떼기 전 월 급여예요. 상여금은 따로 계산돼요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="hi-free">비과세 수당 (원)</label>
              <input id="hi-free" className="input" type="text" inputMode="numeric" autoComplete="off" value={free} aria-invalid={!(f >= 0)} onChange={(e) => setFree(e.target.value.trim())} />
              <p className="field__hint">식대 월 20만 원 이하 등 비과세 금액이에요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="hi-kind">가입 유형</label>
              <select id="hi-kind" className="input" value={kind} onChange={(e) => setKind(e.target.value)}>
                <option value="0">직장가입자 (회사와 반반 부담)</option>
                <option value="1">직장가입자 본인 부담분만 보기</option>
              </select>
            </div>
          </div>
        </section>
      </div>
      <aside className="calc__result" aria-labelledby="hi-result">
        <section className="panel panel--result">
          <h2 id="hi-result" className="panel__title">월 건강보험료 (본인 부담)</h2>
          <div aria-live="polite" aria-atomic="true">
            {ok ? (
              <>
                <p className="result__value">{formatWon(mine)}</p>
                <ul className="result__list">
                  <li>건강보험료 {formatWon(health)} (보험료율 3.595%)</li>
                  <li>장기요양보험료 {formatWon(ltc)} (건강보험료의 13.14%)</li>
                  {kind === "0" ? <li>회사 부담 같은 금액 {formatWon(company)}</li> : null}
                  <li>참고: 국민연금 본인 부담 약 {formatWon(pension)} (4.75%)</li>
                  <li>연간 본인 부담 약 {formatWon(mine * 12)}</li>
                </ul>
              </>
            ) : (
              <p className="result__sub">월 총급여와 비과세 수당을 숫자만 입력해 주세요.</p>
            )}
          </div>
          <p className="result__note">
            어림 계산이에요. 보수월액 상·하한, 연말 정산, 보수 외 소득 보험료, 피부양자 조건은 반영하지 않았어요. 정확한 금액은 급여명세서와 국민건강보험공단에서 확인해요.
          </p>
        </section>
      </aside>
    </div>
  );
}
