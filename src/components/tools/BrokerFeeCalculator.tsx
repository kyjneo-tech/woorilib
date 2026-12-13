"use client";

import { useState } from "react";

const won = new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 0 });
const formatWon = (value: number) => `${won.format(Math.floor(value))}원`;
const num = (text: string) => (/^\d+$/.test(text.replace(/,/g, "")) ? Number(text.replace(/,/g, "")) : NaN);

type Row = { upTo: number; rate: number; cap: number | null };
const EOK = 100_000_000;
const SALE: Row[] = [
  { upTo: 50_000_000, rate: 0.006, cap: 250_000 },
  { upTo: 200_000_000, rate: 0.005, cap: 800_000 },
  { upTo: 900_000_000, rate: 0.004, cap: null },
  { upTo: 1_200_000_000, rate: 0.005, cap: null },
  { upTo: 1_500_000_000, rate: 0.006, cap: null },
  { upTo: Infinity, rate: 0.007, cap: null },
];
const LEASE: Row[] = [
  { upTo: 50_000_000, rate: 0.005, cap: 200_000 },
  { upTo: 100_000_000, rate: 0.004, cap: 300_000 },
  { upTo: 600_000_000, rate: 0.003, cap: null },
  { upTo: 1_200_000_000, rate: 0.004, cap: null },
  { upTo: 1_500_000_000, rate: 0.005, cap: null },
  { upTo: Infinity, rate: 0.006, cap: null },
];

function calc(rows: Row[], amount: number) {
  const row = rows.find((r) => amount < r.upTo) ?? rows[rows.length - 1];
  const raw = Math.floor(amount * row.rate);
  const fee = row.cap !== null ? Math.min(raw, row.cap) : raw;
  return { row, raw, fee };
}

export function BrokerFeeCalculator() {
  const [mode, setMode] = useState<"sale" | "jeonse" | "monthly">("sale");
  const [price, setPrice] = useState("500000000");
  const [deposit, setDeposit] = useState("30000000");
  const [rent, setRent] = useState("800000");

  const p = num(price);
  const d = num(deposit);
  const r = num(rent);
  const okSingle = p > 0 && p <= 100 * EOK;
  const okMonthly = d >= 0 && r > 0 && d <= 100 * EOK && r <= 1 * EOK;

  let base = 0;
  let table = SALE;
  let valid = false;
  let note = "";
  if (mode === "sale") {
    base = p;
    valid = okSingle;
  } else if (mode === "jeonse") {
    base = p;
    table = LEASE;
    valid = okSingle;
  } else {
    table = LEASE;
    valid = okMonthly;
    const first = d + r * 100;
    if (first < 50_000_000) {
      base = d + r * 70;
      note = `보증금 + 월세 × 100이 5,000만 원 미만이라 월세에 70을 곱해 환산했어요.`;
    } else {
      base = first;
      note = "보증금 + 월세 × 100으로 환산했어요.";
    }
  }
  const result = valid ? calc(table, base) : null;
  const vat = result ? Math.floor(result.fee * 0.1) : 0;

  const tabs: [typeof mode, string][] = [
    ["sale", "매매"],
    ["jeonse", "전세"],
    ["monthly", "월세(보증금+월세)"],
  ];

  return (
    <div className="calc">
      <div className="calc__inputs">
        <section className="panel" aria-labelledby="bf-inputs">
          <div className="panel__head">
            <h2 id="bf-inputs" className="panel__title">거래 종류와 금액</h2>
          </div>
          <div role="group" aria-label="거래 종류" style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
            {tabs.map(([key, label]) => (
              <button key={key} type="button" className={mode === key ? "btn btn--primary" : "btn"} aria-pressed={mode === key} onClick={() => setMode(key)}>
                {label}
              </button>
            ))}
          </div>
          {mode !== "monthly" ? (
            <div className="field">
              <label className="field__label" htmlFor="bf-price">{mode === "sale" ? "매매 거래금액 (원)" : "전세 보증금 (원)"}</label>
              <input id="bf-price" className="input" type="text" inputMode="numeric" autoComplete="off" value={price} aria-invalid={!okSingle} onChange={(e) => setPrice(e.target.value.trim())} />
              <p className="field__hint">숫자만 입력해요. 예: 5억 원은 500000000</p>
            </div>
          ) : (
            <div className="field-grid field-grid--2">
              <div className="field">
                <label className="field__label" htmlFor="bf-deposit">보증금 (원)</label>
                <input id="bf-deposit" className="input" type="text" inputMode="numeric" autoComplete="off" value={deposit} aria-invalid={!(d >= 0)} onChange={(e) => setDeposit(e.target.value.trim())} />
              </div>
              <div className="field">
                <label className="field__label" htmlFor="bf-rent">월세 (원)</label>
                <input id="bf-rent" className="input" type="text" inputMode="numeric" autoComplete="off" value={rent} aria-invalid={!(r > 0)} onChange={(e) => setRent(e.target.value.trim())} />
              </div>
            </div>
          )}
        </section>
      </div>
      <aside className="calc__result" aria-labelledby="bf-result">
        <section className="panel panel--result">
          <h2 id="bf-result" className="panel__title">중개보수 상한</h2>
          <div aria-live="polite" aria-atomic="true">
            {result ? (
              <>
                <p className="result__value">{formatWon(result.fee)}</p>
                <ul className="result__list">
                  <li>계산 기준 금액 {formatWon(base)}</li>
                  <li>상한요율 {(result.row.rate * 100).toFixed(1)}%{result.row.cap !== null ? ` (한도 ${formatWon(result.row.cap)})` : " (한도 없음)"}</li>
                  <li>요율만 곱한 금액 {formatWon(result.raw)}</li>
                  <li>부가세 10%를 따로 받는 경우 {formatWon(vat)} 추가, 합계 {formatWon(result.fee + vat)}</li>
                  {note ? <li>{note}</li> : null}
                </ul>
              </>
            ) : (
              <p className="result__sub">금액을 숫자만 입력해 주세요.</p>
            )}
          </div>
          <p className="result__note">
            법정 상한이에요. 중개사와 상한 안에서 협의할 수 있어요. 주택 외(상가·오피스텔 등)와 지자체 조례 차이는 반영하지 않았어요.
          </p>
        </section>
      </aside>
    </div>
  );
}
