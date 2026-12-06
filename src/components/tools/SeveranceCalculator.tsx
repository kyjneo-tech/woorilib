"use client";

import { useState } from "react";

const won = new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 0 });
const formatWon = (value: number) => `${won.format(Math.floor(value))}원`;
const num = (text: string) => (/^\d+(\.\d+)?$/.test(text.replace(/,/g, "")) ? Number(text.replace(/,/g, "")) : NaN);
const dayMs = 86_400_000;
const toDate = (text: string) => (/^\d{4}-\d{2}-\d{2}$/.test(text) ? new Date(`${text}T00:00:00Z`) : null);

export function SeveranceCalculator() {
  const [start, setStart] = useState("2024-03-01");
  const [end, setEnd] = useState("2026-12-31");
  const [pay3, setPay3] = useState("9000000");
  const [bonus, setBonus] = useState("0");
  const [leave, setLeave] = useState("0");
  const [days3, setDays3] = useState("92");
  const [weekHours, setWeekHours] = useState("40");

  const s = toDate(start);
  const e = toDate(end);
  const basePay = num(pay3);
  const bonusYear = num(bonus || "0");
  const leaveYear = num(leave || "0");
  const periodDays = num(days3);
  const hours = num(weekHours);
  const dateOk = !!s && !!e && e.getTime() >= s.getTime();
  const valid = dateOk && basePay >= 0 && bonusYear >= 0 && leaveYear >= 0 && periodDays >= 1 && periodDays <= 100 && hours > 0 && hours <= 52;
  const serviceDays = dateOk ? Math.floor((e!.getTime() - s!.getTime()) / dayMs) + 1 : 0;
  const total3 = valid ? basePay + (bonusYear * 3) / 12 + (leaveYear * 3) / 12 : 0;
  const dailyAvg = valid ? total3 / periodDays : 0;
  const severance = valid ? (dailyAvg * 30 * serviceDays) / 365 : 0;
  const eligible = valid && serviceDays >= 365 && hours >= 15;

  return (
    <div className="calc">
      <div className="calc__inputs">
        <section className="panel" aria-labelledby="sv-inputs">
          <div className="panel__head">
            <h2 id="sv-inputs" className="panel__title">재직 기간과 급여</h2>
          </div>
          <div className="field-grid field-grid--2">
            <div className="field">
              <label className="field__label" htmlFor="sv-start">입사일</label>
              <input id="sv-start" className="input" type="date" value={start} onChange={(ev) => setStart(ev.target.value)} />
            </div>
            <div className="field">
              <label className="field__label" htmlFor="sv-end">퇴사일(마지막 근무일)</label>
              <input id="sv-end" className="input" type="date" value={end} onChange={(ev) => setEnd(ev.target.value)} />
            </div>
            <div className="field">
              <label className="field__label" htmlFor="sv-pay">퇴직 전 3개월 임금 총액 (원)</label>
              <input id="sv-pay" className="input" type="text" inputMode="numeric" autoComplete="off" value={pay3} onChange={(ev) => setPay3(ev.target.value.trim())} />
              <p className="field__hint">기본급, 각종 수당을 세금 떼기 전 금액으로 3개월 합쳐요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="sv-days">그 3개월의 달력 일수</label>
              <input id="sv-days" className="input" type="text" inputMode="numeric" autoComplete="off" value={days3} onChange={(ev) => setDays3(ev.target.value.trim())} />
              <p className="field__hint">보통 89~92일이에요. 퇴사일 직전 3개월의 실제 일수를 세요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="sv-bonus">직전 1년 상여금 총액 (원)</label>
              <input id="sv-bonus" className="input" type="text" inputMode="numeric" autoComplete="off" value={bonus} onChange={(ev) => setBonus(ev.target.value.trim())} />
              <p className="field__hint">없으면 0. 3/12만 평균임금에 넣어요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="sv-leave">직전 연차수당 (원)</label>
              <input id="sv-leave" className="input" type="text" inputMode="numeric" autoComplete="off" value={leave} onChange={(ev) => setLeave(ev.target.value.trim())} />
              <p className="field__hint">퇴사 전해에 받은 연차수당. 없으면 0.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="sv-hours">일주일 소정근로시간</label>
              <input id="sv-hours" className="input" type="text" inputMode="decimal" autoComplete="off" value={weekHours} onChange={(ev) => setWeekHours(ev.target.value.trim())} />
              <p className="field__hint">주 15시간 이상이어야 대상이에요.</p>
            </div>
          </div>
        </section>
      </div>

      <aside className="calc__result" aria-labelledby="sv-result">
        <section className="panel panel--result">
          <h2 id="sv-result" className="panel__title">예상 퇴직금</h2>
          <div aria-live="polite" aria-atomic="true">
            {valid ? (
              <>
                <p className="result__value">{eligible ? formatWon(severance) : "지급 대상 아님"}</p>
                <p className="result__sub">재직일수 {won.format(serviceDays)}일</p>
                <p className="result__sub">1일 평균임금 {formatWon(dailyAvg)}</p>
                <p className="result__sub">계산식 · 평균임금 × 30일 × 재직일수 ÷ 365</p>
                {!eligible && <p className="result__note">재직 1년(365일) 미만이거나 주 15시간 미만이면 법정 퇴직금 대상이 아니에요. 위 금액은 참고용 계산값이에요({formatWon(severance)}).</p>}
              </>
            ) : (
              <p className="result__sub">날짜와 금액, 3개월 일수(1~100)를 바르게 입력해 주세요.</p>
            )}
          </div>
          <p className="result__note">세금 공제 전 어림값이에요. 통상임금이 평균임금보다 높으면 통상임금을 기준으로 해요. 정확한 금액은 회사와 고용노동부 퇴직금 계산기로 확인해 주세요.</p>
        </section>
      </aside>
    </div>
  );
}