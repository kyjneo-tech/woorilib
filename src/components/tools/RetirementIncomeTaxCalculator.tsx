"use client";

import { useState } from "react";
import { BRACKETS } from "@/lib/incometax";

const won = new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 0 });
const formatWon = (value: number) => `${won.format(Math.round(value))}원`;
const digits = (text: string) => text.replace(/,/g, "").trim();
const isInt = (text: string) => text.trim() === "" || /^\d{1,12}$/.test(digits(text));
const toNum = (text: string) => (text.trim() === "" || !isInt(text) ? 0 : Number(digits(text)));

/** 소득세법 제48조 제1항 제1호: 근속연수공제 */
export function serviceDeduction(years: number) {
  if (years <= 5) return 1_000_000 * years;
  if (years <= 10) return 5_000_000 + 2_000_000 * (years - 5);
  if (years <= 20) return 15_000_000 + 2_500_000 * (years - 10);
  return 40_000_000 + 3_000_000 * (years - 20);
}

/** 소득세법 제48조 제1항 제2호: 환산급여공제 */
export function convertedDeduction(v: number) {
  if (v <= 8_000_000) return v;
  if (v <= 70_000_000) return 8_000_000 + (v - 8_000_000) * 0.6;
  if (v <= 100_000_000) return 45_200_000 + (v - 70_000_000) * 0.55;
  if (v <= 300_000_000) return 61_700_000 + (v - 100_000_000) * 0.45;
  return 151_700_000 + (v - 300_000_000) * 0.35;
}

export function retirementTax(pay: number, years: number) {
  const p = Math.max(pay, 0);
  const y = Math.max(Math.floor(years), 1);
  const sd = Math.min(serviceDeduction(y), p);
  const converted = Math.floor(((p - sd) * 12) / y);
  const cd = Math.floor(convertedDeduction(converted));
  const base = Math.max(converted - cd, 0);
  const b = BRACKETS.find((x) => base <= x.upTo) ?? BRACKETS[BRACKETS.length - 1];
  const convertedTax = Math.max(Math.floor(base * b.rate - b.deduction), 0);
  const tax = Math.floor(((convertedTax * y) / 12) / 10) * 10;
  const local = Math.floor((tax * 0.1) / 10) * 10;
  return { pay: p, years: y, sd, converted, cd, base, rate: b.rate, convertedTax, tax, local };
}

const DAY = 86_400_000;
function parse(text: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return null;
  const d = new Date(`${text}T00:00:00Z`);
  return Number.isNaN(d.getTime()) ? null : d;
}
function addMonths(d: Date, m: number) {
  const r = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + m, 1));
  const last = new Date(Date.UTC(r.getUTCFullYear(), r.getUTCMonth() + 1, 0)).getUTCDate();
  r.setUTCDate(Math.min(d.getUTCDate(), last));
  return r;
}
/** 입사일~퇴직일(양끝 포함)의 월수. 1개월 미만 일수는 1개월로 본다. */
export function serviceMonths(start: Date, end: Date) {
  const endEx = new Date(end.getTime() + DAY);
  let m = (endEx.getUTCFullYear() - start.getUTCFullYear()) * 12 + (endEx.getUTCMonth() - start.getUTCMonth());
  while (m > 0 && addMonths(start, m) > endEx) m -= 1;
  if (addMonths(start, m) < endEx) m += 1;
  return Math.max(m, 0);
}

export function RetirementIncomeTaxCalculator() {
  const [pay, setPay] = useState("");
  const [startText, setStartText] = useState("");
  const [endText, setEndText] = useState("");
  const [yearsText, setYearsText] = useState("");

  const p = toNum(pay);
  const s = parse(startText);
  const e = parse(endText);
  const bad = !isInt(pay) || !isInt(yearsText);
  const datesBad = startText.trim() !== "" && endText.trim() !== "" && (!s || !e || e < s);
  let years = 0;
  let months = 0;
  if (s && e && e >= s) {
    months = serviceMonths(s, e);
    years = Math.max(Math.ceil(months / 12), 1);
  } else if (yearsText.trim() !== "" && isInt(yearsText)) {
    years = Math.max(toNum(yearsText), 0);
  }
  const old = s ? s < new Date("2013-01-01T00:00:00Z") : false;
  const ready = p > 0 && years > 0 && !bad && !datesBad;
  const r = ready ? retirementTax(p, years) : null;
  const net = r ? r.pay - r.tax - r.local : 0;

  return (
    <div className="calc">
      <div className="calc__inputs">
        <section className="panel" aria-labelledby="rt-inputs">
          <div className="panel__head">
            <h2 id="rt-inputs" className="panel__title">퇴직급여와 근속기간 입력</h2>
          </div>
          <div className="field-grid field-grid--2">
            <div className="field">
              <label className="field__label" htmlFor="rt-pay">퇴직급여 (원)</label>
              <input id="rt-pay" className="input" type="text" inputMode="numeric" autoComplete="off" placeholder="예: 50000000" value={pay} aria-invalid={!isInt(pay)} onChange={(e2) => setPay(e2.target.value)} />
              <p className="field__hint">세금 떼기 전 퇴직금 전체예요. 비과세 퇴직급여가 있으면 뺀 금액을 넣어요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="rt-years">근속연수 (년, 직접 입력)</label>
              <input id="rt-years" className="input" type="text" inputMode="numeric" autoComplete="off" placeholder="날짜를 넣으면 자동 계산" value={yearsText} aria-invalid={!isInt(yearsText)} onChange={(e2) => setYearsText(e2.target.value)} />
              <p className="field__hint">1년 미만 기간은 1년으로 봐요. 아래 입사일·퇴직일을 넣으면 그 값이 우선이에요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="rt-start">입사일</label>
              <input id="rt-start" className="input" type="date" value={startText} onChange={(e2) => setStartText(e2.target.value)} />
            </div>
            <div className="field">
              <label className="field__label" htmlFor="rt-end">퇴직일</label>
              <input id="rt-end" className="input" type="date" value={endText} onChange={(e2) => setEndText(e2.target.value)} />
            </div>
          </div>
          {bad ? <p className="result__sub">숫자만 입력해 주세요. 소수점이나 글자는 계산하지 않아요.</p> : null}
          {datesBad ? <p className="result__sub">입사일과 퇴직일을 다시 확인해 주세요. 퇴직일이 입사일보다 빠를 수 없어요.</p> : null}
          {old ? <p className="result__sub">2012년 12월 31일 이전 입사분은 옛 규정이 섞여 있어 이 계산기 값과 달라질 수 있어요.</p> : null}
        </section>
      </div>
      <aside className="calc__result" aria-labelledby="rt-result">
        <section className="panel panel--result">
          <h2 id="rt-result" className="panel__title">예상 퇴직소득세</h2>
          <div aria-live="polite" aria-atomic="true">
            <p className="result__value">{r ? formatWon(r.tax + r.local) : "0원"}</p>
            {r ? (
              <ul className="result__list">
                <li>근속연수 {r.years}년{months > 0 ? ` (${months}개월 근무)` : ""}</li>
                <li>근속연수공제 {formatWon(r.sd)}</li>
                <li>환산급여 {formatWon(r.converted)} (공제 후 금액 × 12 ÷ 근속연수)</li>
                <li>환산급여공제 {formatWon(r.cd)}</li>
                <li>퇴직소득과세표준 {formatWon(r.base)} (세율 {Math.round(r.rate * 100)}%)</li>
                <li>환산산출세액 {formatWon(r.convertedTax)}</li>
                <li>소득세 {formatWon(r.tax)} + 지방소득세 {formatWon(r.local)}</li>
                <li>세금 뗀 뒤 받는 돈 약 {formatWon(net)}</li>
              </ul>
            ) : (
              <p className="result__sub">퇴직급여와 근속기간을 넣으면 단계별로 보여 줘요.</p>
            )}
          </div>
          <p className="result__note">
            참고용 어림값이에요. 2013년 이후 근속분과 퇴직급여 전체를 한 번에 받는 경우를 기준으로 했고, 중간정산·임원 퇴직금·IRP 이전(과세이연)은 반영하지 않았어요.
          </p>
        </section>
      </aside>
    </div>
  );
}
