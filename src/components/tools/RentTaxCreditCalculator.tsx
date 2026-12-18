"use client";

import { useState } from "react";

const won = new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 0 });
const formatWon = (value: number) => `${won.format(Math.round(value))}원`;
const digits = (text: string) => text.replace(/,/g, "").trim();
const isInt = (text: string) => /^\d{1,12}$/.test(digits(text));

export const RENT_CREDIT_CAP = 10_000_000;

export function rentCreditRate(gross: number, composite: number | null) {
  const high = gross <= 55_000_000 && (composite === null || composite <= 45_000_000);
  return high ? 0.17 : 0.15;
}

export function rentCredit(paid: number, gross: number, composite: number | null) {
  const counted = Math.min(paid, RENT_CREDIT_CAP);
  const rate = rentCreditRate(gross, composite);
  return { counted, rate, credit: Math.floor(counted * rate) };
}

export function RentTaxCreditCalculator() {
  const [gross, setGross] = useState("");
  const [composite, setComposite] = useState("");
  const [monthly, setMonthly] = useState("");
  const [months, setMonths] = useState("12");
  const [home, setHome] = useState("area");
  const [owner, setOwner] = useState("none");

  const grossOk = isInt(gross);
  const g = grossOk ? Number(digits(gross)) * 10_000 : NaN;
  const compositeOk = composite.trim() === "" || isInt(composite);
  const c = composite.trim() === "" ? null : compositeOk ? Number(digits(composite)) * 10_000 : null;
  const monthlyOk = isInt(monthly);
  const m = monthlyOk ? Number(digits(monthly)) * 10_000 : NaN;
  const n = Number(months);
  const ready = grossOk && monthlyOk && compositeOk;

  const reasons: string[] = [];
  if (ready) {
    if (owner !== "none") reasons.push("12월 31일 현재 세대에 주택이 있으면 공제받을 수 없어요.");
    if (g > 80_000_000) reasons.push("총급여가 8,000만원을 넘으면 공제 대상이 아니에요.");
    if (c !== null && c > 70_000_000) reasons.push("종합소득금액이 7,000만원을 넘으면 공제 대상에서 빠져요.");
    if (home === "none") reasons.push("85㎡ 이하(자녀 3명 이상은 100㎡ 이하)이거나 기준시가 4억원 이하인 주택이어야 해요.");
  }
  const eligible = ready && reasons.length === 0;
  const paid = ready ? m * n : 0;
  const result = eligible ? rentCredit(paid, g, c) : null;

  return (
    <div className="calc">
      <div className="calc__inputs">
        <section className="panel" aria-labelledby="rtc-inputs">
          <div className="panel__head">
            <h2 id="rtc-inputs" className="panel__title">소득과 월세 입력</h2>
          </div>
          <div className="field-grid field-grid--2">
            <div className="field">
              <label className="field__label" htmlFor="rtc-gross">올해 총급여 (만원)</label>
              <input id="rtc-gross" className="input" type="text" inputMode="numeric" autoComplete="off" placeholder="예: 5000" value={gross} aria-invalid={gross !== "" && !grossOk} onChange={(e) => setGross(e.target.value)} />
              <p className="field__hint">원천징수영수증이나 급여명세서의 총급여예요. 비과세 소득은 빠져 있어요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="rtc-composite">종합소득금액 (만원, 선택)</label>
              <input id="rtc-composite" className="input" type="text" inputMode="numeric" autoComplete="off" placeholder="근로소득 외 소득이 있을 때만" value={composite} aria-invalid={!compositeOk} onChange={(e) => setComposite(e.target.value)} />
              <p className="field__hint">근로소득금액에 사업·임대·이자 등을 더한 금액이에요. 급여만 있으면 비워 두세요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="rtc-monthly">월세 (만원)</label>
              <input id="rtc-monthly" className="input" type="text" inputMode="numeric" autoComplete="off" placeholder="예: 60" value={monthly} aria-invalid={monthly !== "" && !monthlyOk} onChange={(e) => setMonthly(e.target.value)} />
            </div>
            <div className="field">
              <label className="field__label" htmlFor="rtc-months">올해 월세를 낸 개월 수</label>
              <select id="rtc-months" className="select" value={months} onChange={(e) => setMonths(e.target.value)}>
                {Array.from({ length: 12 }, (_, i) => 12 - i).map((v) => (
                  <option key={v} value={v}>{v}개월</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="rtc-home">임차한 집의 조건</label>
              <select id="rtc-home" className="select" value={home} onChange={(e) => setHome(e.target.value)}>
                <option value="area">전용 85㎡ 이하 (수도권 밖 읍·면은 100㎡ 이하)</option>
                <option value="price">기준시가 4억원 이하 (면적 무관)</option>
                <option value="kids">자녀·손자녀 3명 이상이고 100㎡ 이하</option>
                <option value="none">위 조건에 해당하지 않아요</option>
              </select>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="rtc-owner">12월 31일 기준 세대 주택 소유</label>
              <select id="rtc-owner" className="select" value={owner} onChange={(e) => setOwner(e.target.value)}>
                <option value="none">세대 전체가 무주택이에요</option>
                <option value="own">세대원 중 주택을 가진 사람이 있어요</option>
              </select>
            </div>
          </div>
        </section>
      </div>
      <aside className="calc__result" aria-labelledby="rtc-result">
        <section className="panel panel--result">
          <h2 id="rtc-result" className="panel__title">예상 월세 세액공제</h2>
          <div aria-live="polite" aria-atomic="true">
            {!ready ? (
              <p className="result__sub">총급여와 월세를 숫자로 입력하면 공제액이 나와요.</p>
            ) : result ? (
              <>
                <p className="result__value">{formatWon(result.credit)}</p>
                <ul className="result__list">
                  <li>올해 낸 월세 합계 {formatWon(paid)}</li>
                  <li>공제 대상으로 인정되는 월세 {formatWon(result.counted)}{paid > RENT_CREDIT_CAP ? " (연 1,000만원 한도 적용)" : ""}</li>
                  <li>적용 공제율 {Math.round(result.rate * 100)}%</li>
                  <li>세금에서 바로 빠지는 금액이에요 (산출세액 한도 안에서)</li>
                </ul>
              </>
            ) : (
              <>
                <p className="result__value">공제 대상이 아니에요</p>
                <ul className="result__list">
                  {reasons.map((r) => (<li key={r}>{r}</li>))}
                </ul>
              </>
            )}
          </div>
          <p className="result__note">
            참고용 어림값이에요. 세대주와 배우자가 각각 월세를 내도 월세액은 합쳐서 연 1,000만원까지만 인정돼요. 실제 환급액은 회사의 연말정산 결과로 확인하세요.
          </p>
        </section>
      </aside>
    </div>
  );
}
