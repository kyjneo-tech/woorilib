"use client";

import { useState } from "react";

const won = new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 0 });
const formatWon = (value: number) => `${won.format(Math.round(value))}원`;
const num = (text: string) => (/^\d+$/.test(text.replace(/,/g, "")) ? Number(text.replace(/,/g, "")) : NaN);
const dec = (text: string) => (/^\d+(\.\d+)?$/.test(text) ? Number(text) : NaN);

export function legalRate(base: number) {
  return Math.min(10, base + 2);
}
export function jeonseToMonthly(jeonse: number, deposit: number, rate: number) {
  return ((jeonse - deposit) * (rate / 100)) / 12;
}
export function monthlyToJeonse(deposit: number, monthly: number, rate: number) {
  return deposit + (monthly * 12) / (rate / 100);
}

export function RentConversionCalculator() {
  const [mode, setMode] = useState("0");
  const [jeonse, setJeonse] = useState("300000000");
  const [deposit, setDeposit] = useState("50000000");
  const [monthly, setMonthly] = useState("1000000");
  const [base, setBase] = useState("2.5");
  const [custom, setCustom] = useState("");

  const b = dec(base);
  const legal = b >= 0 && b <= 20 ? legalRate(b) : NaN;
  const c = custom === "" ? NaN : dec(custom);
  const rate = custom === "" ? legal : c;
  const rateOk = rate > 0 && rate <= 30;
  const j = num(jeonse);
  const d = num(deposit);
  const m = num(monthly);

  let result: number | null = null;
  let valid = false;
  if (rateOk) {
    if (mode === "0" && j > 0 && d >= 0 && d < j) {
      valid = true;
      result = jeonseToMonthly(j, d, rate);
    } else if (mode === "1" && d >= 0 && m > 0 && d <= 100_000_000_000) {
      valid = true;
      result = monthlyToJeonse(d, m, rate);
    }
  }

  return (
    <div className="calc">
      <div className="calc__inputs">
        <section className="panel" aria-labelledby="rc-inputs">
          <div className="panel__head">
            <h2 id="rc-inputs" className="panel__title">전환 조건 입력</h2>
          </div>
          <div className="field-grid field-grid--2">
            <div className="field">
              <label className="field__label" htmlFor="rc-mode">전환 방향</label>
              <select id="rc-mode" className="input" value={mode} onChange={(e) => setMode(e.target.value)}>
                <option value="0">전세 → 월세</option>
                <option value="1">월세 → 전세</option>
              </select>
            </div>
            {mode === "0" ? (
              <div className="field">
                <label className="field__label" htmlFor="rc-jeonse">현재 전세금 (원)</label>
                <input id="rc-jeonse" className="input" type="text" inputMode="numeric" autoComplete="off" value={jeonse} aria-invalid={!(j > 0)} onChange={(e) => setJeonse(e.target.value.trim())} />
              </div>
            ) : (
              <div className="field">
                <label className="field__label" htmlFor="rc-monthly">월세 (원)</label>
                <input id="rc-monthly" className="input" type="text" inputMode="numeric" autoComplete="off" value={monthly} aria-invalid={!(m > 0)} onChange={(e) => setMonthly(e.target.value.trim())} />
              </div>
            )}
            <div className="field">
              <label className="field__label" htmlFor="rc-deposit">{mode === "0" ? "월세로 바꾼 뒤 남길 보증금 (원)" : "월세 계약의 보증금 (원)"}</label>
              <input id="rc-deposit" className="input" type="text" inputMode="numeric" autoComplete="off" value={deposit} aria-invalid={!(d >= 0)} onChange={(e) => setDeposit(e.target.value.trim())} />
            </div>
            <div className="field">
              <label className="field__label" htmlFor="rc-base">한국은행 기준금리 (%)</label>
              <input id="rc-base" className="input" type="text" inputMode="decimal" autoComplete="off" value={base} aria-invalid={!(b >= 0)} onChange={(e) => setBase(e.target.value.trim())} />
              <p className="field__hint">계약 시점의 기준금리를 넣어요. 기준금리 + 2%p와 연 10% 중 낮은 값이 법정 상한이에요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="rc-custom">직접 정한 전환율 (%, 선택)</label>
              <input id="rc-custom" className="input" type="text" inputMode="decimal" autoComplete="off" placeholder="비우면 법정 상한 사용" value={custom} onChange={(e) => setCustom(e.target.value.trim())} />
            </div>
          </div>
        </section>
      </div>
      <aside className="calc__result" aria-labelledby="rc-result">
        <section className="panel panel--result">
          <h2 id="rc-result" className="panel__title">{mode === "0" ? "계산된 월세" : "계산된 전세금"}</h2>
          <div aria-live="polite" aria-atomic="true">
            {valid && result !== null ? (
              <>
                <p className="result__value">{mode === "0" ? `월 ${formatWon(result)}` : formatWon(result)}</p>
                <ul className="result__list">
                  <li>적용 전환율 연 {rate.toFixed(2)}%{custom === "" ? " (법정 상한)" : " (직접 입력)"}</li>
                  <li>법정 상한 전환율 연 {Number.isNaN(legal) ? "-" : legal.toFixed(2)}%</li>
                  {mode === "0" ? <li>월세로 바뀌는 금액 {formatWon(j - d)}</li> : <li>월세 연 환산 {formatWon(m * 12)}</li>}
                  {mode === "0" ? <li>연 월세 합계 약 {formatWon(result * 12)}</li> : null}
                </ul>
              </>
            ) : (
              <p className="result__sub">숫자만 입력해 주세요. 전세금은 남길 보증금보다 커야 해요.</p>
            )}
          </div>
          <p className="result__note">
            어림 계산이에요. 월차임 전환 상한은 이미 맺은 계약 중간에 보증금을 월세로 바꿀 때 적용돼요. 새 계약의 시세는 이 상한과 다를 수 있어요.
          </p>
        </section>
      </aside>
    </div>
  );
}
