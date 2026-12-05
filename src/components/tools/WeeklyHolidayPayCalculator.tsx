"use client";

import { useState } from "react";

const MIN_WAGE = 10_320;
const won = new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 0 });
const formatWon = (value: number) => `${won.format(Math.floor(value))}원`;
const num = (text: string) => (/^\d+(\.\d+)?$/.test(text) ? Number(text) : NaN);

export function WeeklyHolidayPayCalculator() {
  const [wage, setWage] = useState("10320");
  const [hours, setHours] = useState("40");
  const [days, setDays] = useState("5");

  const hourly = num(wage.replace(/,/g, ""));
  const weekHours = num(hours);
  const workDays = num(days);
  const valid = hourly > 0 && weekHours > 0 && weekHours <= 52 && workDays >= 1 && workDays <= 7;
  const eligible = valid && weekHours >= 15;
  const holidayHours = eligible ? (Math.min(weekHours, 40) / 40) * 8 : 0;
  const weeklyHolidayPay = holidayHours * hourly;
  const weeklyBase = weekHours * hourly;
  const monthlyHours = valid ? ((Math.min(weekHours, 40) + holidayHours) * 365) / 7 / 12 : 0;
  const monthly = valid ? ((weekHours + holidayHours) * hourly * 365) / 7 / 12 : 0;

  return (
    <div className="calc">
      <div className="calc__inputs">
        <section className="panel" aria-labelledby="wh-inputs">
          <div className="panel__head">
            <h2 id="wh-inputs" className="panel__title">근무 조건</h2>
          </div>
          <div className="field-grid field-grid--2">
            <div className="field">
              <label className="field__label" htmlFor="wh-wage">시급 (원)</label>
              <input id="wh-wage" className="input" type="text" inputMode="numeric" autoComplete="off"
                value={wage} aria-invalid={wage !== "" && !(hourly > 0)}
                onChange={(event) => setWage(event.target.value.trim())} />
              <p className="field__hint">2026년 최저시급은 {formatWon(MIN_WAGE)}이에요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="wh-hours">일주일 소정근로시간 (시간)</label>
              <input id="wh-hours" className="input" type="text" inputMode="decimal" autoComplete="off"
                value={hours} aria-invalid={hours !== "" && !(weekHours > 0 && weekHours <= 52)}
                onChange={(event) => setHours(event.target.value.trim())} />
              <p className="field__hint">계약서에 적힌 주당 근무시간이에요. 휴게시간은 빼요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="wh-days">일주일 근무일 수</label>
              <input id="wh-days" className="input" type="text" inputMode="numeric" autoComplete="off"
                value={days} aria-invalid={days !== "" && !(workDays >= 1 && workDays <= 7)}
                onChange={(event) => setDays(event.target.value.trim())} />
              <p className="field__hint">개근했다고 가정해요. 결근한 주는 주휴수당이 없어요.</p>
            </div>
          </div>
        </section>
      </div>

      <aside className="calc__result" aria-labelledby="wh-result">
        <section className="panel panel--result">
          <h2 id="wh-result" className="panel__title">주휴수당과 월급 환산</h2>
          <div aria-live="polite" aria-atomic="true">
            {valid ? (
              <>
                <p className="result__value">{eligible ? formatWon(weeklyHolidayPay) : "0원"}</p>
                <p className="result__sub">
                  {eligible
                    ? `1주 주휴수당 · 주휴시간 ${Math.round(holidayHours * 100) / 100}시간 × 시급`
                    : "주 15시간 미만이라 주휴수당 대상이 아니에요."}
                </p>
                <p className="result__sub">1주 기본급 {formatWon(weeklyBase)}</p>
                <p className="result__sub">1주 합계 {formatWon(weeklyBase + weeklyHolidayPay)}</p>
                <p className="result__sub">월 환산 급여 약 {formatWon(monthly)} (월 {Math.round(monthlyHours * 10) / 10}시간 기준)</p>
                {hourly < MIN_WAGE && <p className="result__note">입력한 시급이 2026년 최저시급 {formatWon(MIN_WAGE)}보다 낮아요. 시급을 다시 확인해 주세요.</p>}
                {weekHours > 40 && <p className="result__note">주 40시간을 넘는 시간은 연장근로라 가산수당이 붙을 수 있어요. 이 계산기는 가산수당을 넣지 않아요.</p>}
              </>
            ) : (
              <p className="result__sub">시급, 주당 근무시간(52시간 이하), 근무일 수(1~7)를 바르게 입력해 주세요.</p>
            )}
          </div>
          <p className="result__note">
            개근한 주를 기준으로 한 어림값이고 세금·4대보험 공제 전 금액이에요. 실제 지급액은 근로계약서와 급여명세서로 확인해 주세요.
          </p>
        </section>
      </aside>
    </div>
  );
}
