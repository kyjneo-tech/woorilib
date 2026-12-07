"use client";

import { useState } from "react";

const MIN_WAGE = 10_320;
const LOWER = Math.floor(MIN_WAGE * 8 * 0.8);
const UPPER_DEFAULT = 68_100;
const won = new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 0 });
const formatWon = (value: number) => `${won.format(Math.floor(value))}원`;
const num = (text: string) => (/^\d+(\.\d+)?$/.test(text) ? Number(text) : NaN);

const DAYS_UNDER50 = [120, 150, 180, 210, 240];
const DAYS_50PLUS = [120, 180, 210, 240, 270];

function tier(years: number) {
  if (years < 1) return 0;
  if (years < 3) return 1;
  if (years < 5) return 2;
  if (years < 10) return 3;
  return 4;
}

export function UnemploymentBenefitCalculator() {
  const [total, setTotal] = useState("9000000");
  const [daysText, setDaysText] = useState("92");
  const [years, setYears] = useState("3");
  const [senior, setSenior] = useState(false);
  const [insured, setInsured] = useState("540");
  const [upper, setUpper] = useState(String(UPPER_DEFAULT));

  const sum = num(total.replace(/,/g, ""));
  const days = num(daysText);
  const yr = num(years);
  const ins = num(insured);
  const cap = num(upper.replace(/,/g, ""));
  const valid = sum > 0 && days >= 28 && days <= 100 && yr >= 0 && yr <= 50 && ins >= 0 && cap >= LOWER;
  const avg = valid ? sum / days : 0;
  const raw = avg * 0.6;
  const daily = valid ? Math.min(Math.max(raw, LOWER), cap) : 0;
  const payDays = valid ? (senior ? DAYS_50PLUS : DAYS_UNDER50)[tier(yr)] : 0;
  const totalPay = daily * payDays;
  const eligible = ins >= 180;
  const note = raw < LOWER ? "(하한액 적용)" : raw > cap ? "(상한액 적용)" : "";

  return (
    <div className="calc">
      <div className="calc__inputs">
        <section className="panel" aria-labelledby="ub-inputs">
          <div className="panel__head">
            <h2 id="ub-inputs" className="panel__title">퇴사 전 임금과 가입 기간</h2>
          </div>
          <div className="field-grid field-grid--2">
            <div className="field">
              <label className="field__label" htmlFor="ub-total">퇴직 전 3개월 임금 총액 (원)</label>
              <input id="ub-total" className="input" type="text" inputMode="numeric" autoComplete="off"
                value={total} aria-invalid={total !== "" && !(sum > 0)}
                onChange={(event) => setTotal(event.target.value.trim())} />
              <p className="field__hint">세전 기본급·수당·상여금(연 상여의 3/12) 합계예요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="ub-days">그 3개월의 달력 일수</label>
              <input id="ub-days" className="input" type="text" inputMode="numeric" autoComplete="off"
                value={daysText} aria-invalid={daysText !== "" && !(days >= 28 && days <= 100)}
                onChange={(event) => setDaysText(event.target.value.trim())} />
              <p className="field__hint">보통 89~92일이에요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="ub-years">고용보험 가입 기간 (년)</label>
              <input id="ub-years" className="input" type="text" inputMode="decimal" autoComplete="off"
                value={years} aria-invalid={years !== "" && !(yr >= 0)}
                onChange={(event) => setYears(event.target.value.trim())} />
              <p className="field__hint">이어진 가입 기간을 합쳐요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="ub-ins">퇴사 전 18개월 중 보험료 낸 날 수 (일)</label>
              <input id="ub-ins" className="input" type="text" inputMode="numeric" autoComplete="off"
                value={insured} aria-invalid={insured !== "" && !(ins >= 0)}
                onChange={(event) => setInsured(event.target.value.trim())} />
              <p className="field__hint">180일 이상이어야 신청할 수 있어요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="ub-upper">1일 상한액 (원)</label>
              <input id="ub-upper" className="input" type="text" inputMode="numeric" autoComplete="off"
                value={upper} aria-invalid={upper !== "" && !(cap >= LOWER)}
                onChange={(event) => setUpper(event.target.value.trim())} />
              <p className="field__hint">고용노동부 고시 기준이에요. 바뀌면 직접 고쳐 주세요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="ub-senior">나이·장애 조건</label>
              <select id="ub-senior" className="input" value={senior ? "y" : "n"}
                onChange={(event) => setSenior(event.target.value === "y")}>
                <option value="n">50세 미만</option>
                <option value="y">50세 이상 또는 장애인</option>
              </select>
              <p className="field__hint">이직일 기준 나이예요.</p>
            </div>
          </div>
        </section>
      </div>

      <aside className="calc__result" aria-labelledby="ub-result">
        <section className="panel panel--result">
          <h2 id="ub-result" className="panel__title">예상 구직급여</h2>
          <div aria-live="polite" aria-atomic="true">
            {valid ? (
              <>
                <p className="result__value">{formatWon(daily)}</p>
                <p className="result__sub">1일 구직급여 {note}</p>
                <p className="result__sub">1일 평균임금 {formatWon(avg)} × 60% = {formatWon(raw)}</p>
                <p className="result__sub">소정급여일수 {payDays}일</p>
                <p className="result__sub">총 예상 수급액 약 {formatWon(totalPay)}</p>
                <p className="result__sub">한 달(30일) 환산 약 {formatWon(daily * 30)}</p>
                {!eligible && <p className="result__note">보험료 낸 날이 180일 미만이면 구직급여를 받을 수 없어요.</p>}
              </>
            ) : (
              <p className="result__sub">임금 총액, 일수(28~100), 가입 기간, 상한액(하한 {formatWon(LOWER)} 이상)을 바르게 입력해 주세요.</p>
            )}
          </div>
          <p className="result__note">
            비자발적 퇴사 등 수급 자격을 갖췄다고 가정한 어림값이에요. 실제 금액은 고용센터 심사로 정해져요. 1일 하한액은 2026년 최저시급 {formatWon(MIN_WAGE)} × 8시간 × 80% = {formatWon(LOWER)}이에요.
          </p>
        </section>
      </aside>
    </div>
  );
}
