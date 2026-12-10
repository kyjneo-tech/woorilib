"use client";

import { useState } from "react";
import { grossFromNet, withhold } from "@/lib/freelance";

const won = new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 0 });
const formatWon = (value: number) => `${won.format(Math.floor(value))}원`;
const num = (text: string) => (/^\d+$/.test(text) ? Number(text) : NaN);

export function FreelanceCalculator() {
  const [mode, setMode] = useState<"forward" | "reverse">("forward");
  const [amount, setAmount] = useState("3000000");
  const [months, setMonths] = useState("12");

  const a = num(amount.replace(/,/g, ""));
  const mo = num(months);
  const valid = a >= 10_000 && a <= 1_000_000_000 && mo >= 1 && mo <= 12;
  const r = valid ? (mode === "forward" ? withhold(a) : grossFromNet(a)) : null;

  return (
    <div className="calc">
      <div className="calc__inputs">
        <section className="panel" aria-labelledby="fl-inputs">
          <div className="panel__head">
            <h2 id="fl-inputs" className="panel__title">지급 정보</h2>
          </div>
          <div className="field-grid field-grid--2">
            <div className="field">
              <label className="field__label" htmlFor="fl-mode">계산 방향</label>
              <select id="fl-mode" className="input" value={mode} onChange={(e) => setMode(e.target.value as "forward" | "reverse")}>
                <option value="forward">세전 금액 → 실수령액</option>
                <option value="reverse">받고 싶은 실수령액 → 세전 금액</option>
              </select>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="fl-amount">{mode === "forward" ? "세전 계약 금액 (원)" : "받고 싶은 실수령액 (원)"}</label>
              <input id="fl-amount" className="input" type="text" inputMode="numeric" autoComplete="off"
                value={amount} aria-invalid={amount !== "" && !(a >= 10_000 && a <= 1_000_000_000)}
                onChange={(event) => setAmount(event.target.value.trim())} />
              <p className="field__hint">한 번에 지급받는 금액이에요. 1만 원 이상으로 넣어요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="fl-months">같은 금액을 받는 달 수 (1년 기준)</label>
              <input id="fl-months" className="input" type="text" inputMode="numeric" autoComplete="off"
                value={months} aria-invalid={months !== "" && !(mo >= 1 && mo <= 12)}
                onChange={(event) => setMonths(event.target.value.trim())} />
              <p className="field__hint">연간 합계를 보려고 쓰는 칸이에요. 매달 받으면 12예요.</p>
            </div>
          </div>
        </section>
      </div>

      <aside className="calc__result" aria-labelledby="fl-result">
        <section className="panel panel--result">
          <h2 id="fl-result" className="panel__title">{mode === "forward" ? "예상 실수령액" : "필요한 세전 금액"}</h2>
          <div aria-live="polite" aria-atomic="true">
            {r ? (
              <>
                <p className="result__value">{formatWon(mode === "forward" ? r.net : r.gross)}</p>
                <p className="result__sub">세전 {formatWon(r.gross)} − 원천징수 {formatWon(r.total)} = 실수령 {formatWon(r.net)}</p>
                <ul className="result__list">
                  <li>소득세 3% {formatWon(r.incomeTax)}</li>
                  <li>지방소득세 0.3% {formatWon(r.localTax)}</li>
                  <li>{mo}회 받으면 원천징수 합계 {formatWon(r.total * mo)}</li>
                  <li>{mo}회 받으면 실수령 합계 {formatWon(r.net * mo)}</li>
                </ul>
              </>
            ) : (
              <p className="result__sub">금액(1만 원~10억 원)과 달 수(1~12)를 바르게 입력해 주세요.</p>
            )}
          </div>
          <p className="result__note">
            3.3%는 미리 낸 세금이에요. 다음 해 5월 종합소득세 신고에서 실제 세금과 정산해 환급받거나 더 낼 수 있어요.
          </p>
        </section>
      </aside>
    </div>
  );
}
