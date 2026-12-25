"use client";

import { useState } from "react";

const won = new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 0 });
const formatWon = (value: number) => `${won.format(Math.round(value))}원`;
const digits = (text: string) => text.replace(/,/g, "").trim();
const isInt = (text: string) => text.trim() === "" || /^\d{1,10}$/.test(digits(text));
const toNum = (text: string) => (text.trim() === "" || !isInt(text) ? 0 : Number(digits(text)));

export const REDUCTION_LIMIT = 2_000_000;
export const YOUTH_RATE = 0.9;
export const OTHER_RATE = 0.7;

export function reductionResult(tax: number, youth: boolean) {
  const rate = youth ? YOUTH_RATE : OTHER_RATE;
  const raw = Math.floor(tax * rate);
  const reduction = Math.min(raw, REDUCTION_LIMIT);
  return {
    rate,
    raw,
    reduction,
    capped: raw > REDUCTION_LIMIT,
    payTax: Math.max(tax - reduction, 0),
    capTax: Math.ceil(REDUCTION_LIMIT / rate),
  };
}

export function youthAgeCheck(age: number, militaryMonths: number) {
  const months = Math.min(Math.max(militaryMonths, 0), 72);
  const adjusted = age - months / 12;
  return { adjusted, ok: age >= 15 && adjusted < 35 };
}

export function endMonth(dateText: string, years: number) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateText);
  if (!m) return null;
  return { year: Number(m[1]) + years, month: Number(m[2]) };
}

export function SmeEmployeeTaxReductionCalculator() {
  const [kind, setKind] = useState("youth");
  const [tax, setTax] = useState("");
  const [age, setAge] = useState("");
  const [military, setMilitary] = useState("");
  const [start, setStart] = useState("");

  const youth = kind === "youth";
  const t = toNum(tax);
  const r = reductionResult(t, youth);
  const ageNum = toNum(age);
  const mil = toNum(military);
  const chk = youthAgeCheck(ageNum, mil);
  const end = endMonth(start, youth ? 5 : 3);
  const late = start !== "" && start > "2026-12-31";
  const bad = !isInt(tax) || !isInt(age) || !isInt(military);

  return (
    <div className="calc">
      <div className="calc__inputs">
        <section className="panel" aria-labelledby="sme-inputs">
          <div className="panel__head">
            <h2 id="sme-inputs" className="panel__title">감면 대상과 세금 입력</h2>
          </div>
          <div className="field-grid field-grid--2">
            <div className="field">
              <label className="field__label" htmlFor="sme-kind">감면 대상 유형</label>
              <select id="sme-kind" className="select" value={kind} onChange={(e) => setKind(e.target.value)}>
                <option value="youth">청년 (90%, 5년)</option>
                <option value="other">60세 이상·장애인·경력단절근로자 (70%, 3년)</option>
              </select>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="sme-tax">1년 동안 낼 소득세 산출세액 (원)</label>
              <input id="sme-tax" className="input" type="text" inputMode="numeric" autoComplete="off" placeholder="예: 1500000" value={tax} aria-invalid={!isInt(tax)} onChange={(e) => setTax(e.target.value)} />
              <p className="field__hint">감면 대상 회사에서 받은 월급에 매겨지는 한 해치 소득세예요. 다른 공제를 반영하기 전 금액이에요. 소득세 계산기 결과를 넣어도 돼요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="sme-start">입사일(근로계약 체결일)</label>
              <input id="sme-start" className="input" type="date" value={start} onChange={(e) => setStart(e.target.value)} />
              <p className="field__hint">감면이 끝나는 달을 알려 드려요. 감면은 이 날부터 청년 5년, 그 외 3년이 되는 날이 속한 달까지예요.</p>
            </div>
            {youth ? (
              <div className="field">
                <label className="field__label" htmlFor="sme-age">입사일 기준 만 나이 (세)</label>
                <input id="sme-age" className="input" type="text" inputMode="numeric" autoComplete="off" placeholder="예: 36" value={age} aria-invalid={!isInt(age)} onChange={(e) => setAge(e.target.value)} />
                <p className="field__hint">청년은 입사일에 만 15세 이상 34세 이하여야 해요.</p>
              </div>
            ) : null}
            {youth ? (
              <div className="field">
                <label className="field__label" htmlFor="sme-mil">병역 복무기간 (개월)</label>
                <input id="sme-mil" className="input" type="text" inputMode="numeric" autoComplete="off" placeholder="없으면 비워 두세요" value={military} aria-invalid={!isInt(military)} onChange={(e) => setMilitary(e.target.value)} />
                <p className="field__hint">현역병·사회복무요원·장교·부사관 복무기간이고 최대 6년(72개월)까지 빼 줘요.</p>
              </div>
            ) : null}
          </div>
          {bad ? <p className="result__sub">숫자만 입력해 주세요. 소수점이나 글자는 계산하지 않아요.</p> : null}
        </section>
      </div>
      <aside className="calc__result" aria-labelledby="sme-result">
        <section className="panel panel--result">
          <h2 id="sme-result" className="panel__title">예상 소득세 감면액 (1년)</h2>
          <div aria-live="polite" aria-atomic="true">
            <p className="result__value">{formatWon(r.reduction)}</p>
            <ul className="result__list">
              <li>산출세액 {formatWon(t)} × {youth ? "90%" : "70%"} = {formatWon(r.raw)}</li>
              <li>한도 연 200만원 {r.capped ? `적용 (${formatWon(r.raw - REDUCTION_LIMIT)} 초과분은 감면되지 않아요)` : "안쪽이라 그대로 적용"}</li>
              <li>감면 후 내는 소득세 {formatWon(r.payTax)}</li>
              <li>산출세액이 약 {formatWon(r.capTax)}을 넘으면 200만원 한도에 걸려요</li>
              {end ? <li>감면은 {end.year}년 {end.month}월분 급여까지예요</li> : null}
            </ul>
            {youth && ageNum > 0 ? (
              <p className="result__sub">
                병역 기간을 빼고 계산한 나이는 약 {chk.adjusted.toFixed(1)}세예요. {chk.ok ? "34세 이하라 청년 요건을 채울 가능성이 커요." : "35세 미만이 아니라 청년 요건에 맞지 않아요."}
              </p>
            ) : null}
            {late ? <p className="result__sub">입력한 입사일이 2026년 12월 31일 뒤예요. 현재 확인한 조문의 취업 기한을 넘으니 연장 개정 여부를 국세청에서 확인해 주세요.</p> : null}
          </div>
          <p className="result__note">
            참고용 어림값이에요. 회사가 감면 대상 업종의 중소기업이어야 하고, 신청서를 회사에 내야 적용돼요. 이미 소득이 있는 달만 감면되니 중간에 입사했다면 그 해 산출세액을 감면 기간 소득분으로만 넣어 주세요. 지방소득세는 따로 확인해 주세요.
          </p>
        </section>
      </aside>
    </div>
  );
}
