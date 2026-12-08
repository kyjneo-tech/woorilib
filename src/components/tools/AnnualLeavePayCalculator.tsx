"use client";

import { useState } from "react";

const MIN_WAGE = 10_320;
const won = new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 0 });
const formatWon = (value: number) => `${won.format(Math.floor(value))}원`;
const num = (text: string) => (/^\d+(\.\d+)?$/.test(text) ? Number(text) : NaN);

export function AnnualLeavePayCalculator() {
  const [wage, setWage] = useState("10320");
  const [dayHours, setDayHours] = useState("8");
  const [months, setMonths] = useState("36");
  const [used, setUsed] = useState("5");

  const hourly = num(wage.replace(/,/g, ""));
  const hoursPerDay = num(dayHours);
  const tenure = num(months);
  const usedDays = num(used);
  const valid = hourly > 0 && hoursPerDay > 0 && hoursPerDay <= 12 && tenure >= 1 && tenure <= 600 && usedDays >= 0;
  const years = valid ? Math.floor(tenure / 12) : 0;
  const entitled = !valid ? 0 : tenure < 12 ? Math.min(11, Math.floor(tenure)) : Math.min(25, 15 + Math.floor((years - 1) / 2));
  const unused = valid ? Math.max(0, entitled - usedDays) : 0;
  const dailyWage = valid ? hourly * hoursPerDay : 0;
  const pay = unused * dailyWage;

  return (
    <div className="calc">
      <div className="calc__inputs">
        <section className="panel" aria-labelledby="al-inputs">
          <div className="panel__head">
            <h2 id="al-inputs" className="panel__title">근무 조건</h2>
          </div>
          <div className="field-grid field-grid--2">
            <div className="field">
              <label className="field__label" htmlFor="al-wage">시급 (원)</label>
              <input id="al-wage" className="input" type="text" inputMode="numeric" autoComplete="off"
                value={wage} aria-invalid={wage !== "" && !(hourly > 0)}
                onChange={(event) => setWage(event.target.value.trim())} />
              <p className="field__hint">통상임금 기준 시급이에요. 2026년 최저시급은 {formatWon(MIN_WAGE)}이에요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="al-hours">하루 소정근로시간 (시간)</label>
              <input id="al-hours" className="input" type="text" inputMode="decimal" autoComplete="off"
                value={dayHours} aria-invalid={dayHours !== "" && !(hoursPerDay > 0 && hoursPerDay <= 12)}
                onChange={(event) => setDayHours(event.target.value.trim())} />
              <p className="field__hint">주 5일 8시간 근무라면 8을 넣어요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="al-months">근속 개월 수</label>
              <input id="al-months" className="input" type="text" inputMode="numeric" autoComplete="off"
                value={months} aria-invalid={months !== "" && !(tenure >= 1 && tenure <= 600)}
                onChange={(event) => setMonths(event.target.value.trim())} />
              <p className="field__hint">입사일부터 오늘(또는 퇴사일)까지 채운 개월 수예요. 3년이면 36이에요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="al-used">이미 쓴 연차 (일)</label>
              <input id="al-used" className="input" type="text" inputMode="decimal" autoComplete="off"
                value={used} aria-invalid={used !== "" && !(usedDays >= 0)}
                onChange={(event) => setUsed(event.target.value.trim())} />
              <p className="field__hint">올해 쓴 연차일수예요. 반차는 0.5로 계산해요.</p>
            </div>
          </div>
        </section>
      </div>

      <aside className="calc__result" aria-labelledby="al-result">
        <section className="panel panel--result">
          <h2 id="al-result" className="panel__title">미사용 연차수당</h2>
          <div aria-live="polite" aria-atomic="true">
            {valid ? (
              <>
                <p className="result__value">{formatWon(pay)}</p>
                <p className="result__sub">미사용 {unused}일 × 1일 통상임금 {formatWon(dailyWage)}</p>
                <p className="result__sub">발생 연차 {entitled}일 · 사용 {usedDays}일</p>
                {tenure < 12 && <p className="result__note">근속 1년 미만은 개근한 달마다 1일씩, 최대 11일까지로 계산해요.</p>}
                {tenure >= 12 && <p className="result__note">근속 {years}년 기준 {entitled}일이에요. 직전 1년 출근율이 80% 이상이라고 가정해요.</p>}
                {hourly < MIN_WAGE && <p className="result__note">입력한 시급이 2026년 최저시급 {formatWon(MIN_WAGE)}보다 낮아요. 시급을 다시 확인해 주세요.</p>}
              </>
            ) : (
              <p className="result__sub">시급, 하루 근무시간(12시간 이하), 근속 개월 수(1~600), 사용 연차를 바르게 입력해 주세요.</p>
            )}
          </div>
          <p className="result__note">
            어림값이에요. 회사 취업규칙의 회계연도 기준 정산, 연차 사용 촉진 여부에 따라 실제 지급액은 달라질 수 있어요. 세금 공제 전 금액이에요.
          </p>
        </section>
      </aside>
    </div>
  );
}