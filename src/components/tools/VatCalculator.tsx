"use client";

import { useState } from "react";

const won = new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 0 });
const formatWon = (value: number) => `${won.format(Math.floor(value))}원`;
const num = (text: string) => (/^\d+$/.test(text.replace(/,/g, "")) ? Number(text.replace(/,/g, "")) : NaN);

const INDUSTRIES: [string, number][] = [
  ["소매업·음식점업", 0.15],
  ["제조업·농림어업·소화물 운송업", 0.2],
  ["숙박업", 0.25],
  ["건설업·운수·창고·통신업", 0.3],
  ["기타 서비스업(금융·보험 포함)", 0.4],
];

export function VatCalculator() {
  const [mode, setMode] = useState<"supply" | "total" | "simple">("supply");
  const [amount, setAmount] = useState("1000000");
  const [sales, setSales] = useState("60000000");
  const [purchase, setPurchase] = useState("10000000");
  const [ratio, setRatio] = useState("0.15");

  const a = num(amount);
  const s = num(sales);
  const p = num(purchase);
  const rate = Number(ratio);
  const okAmount = a > 0 && a <= 100_000_000_000;
  const supply = mode === "supply" ? a : Math.round(a / 1.1);
  const vat = mode === "supply" ? Math.floor(a * 0.1) : a - supply;
  const total = mode === "supply" ? a + vat : a;

  const okSimple = s > 0 && p >= 0 && s <= 10_000_000_000 && p <= 10_000_000_000;
  const gross = okSimple ? Math.floor(s * rate * 0.1) : 0;
  const credit = okSimple ? Math.floor(p * 0.005) : 0;
  const payable = Math.max(0, gross - credit);
  const exempt = okSimple && s < 48_000_000;
  const taxInvoice = okSimple && s >= 48_000_000 ? payable : 0;

  const tabs: [typeof mode, string][] = [
    ["supply", "공급가액으로 계산"],
    ["total", "합계금액에서 역산"],
    ["simple", "간이과세자 납부세액"],
  ];

  return (
    <div className="calc">
      <div className="calc__inputs">
        <section className="panel" aria-labelledby="vat-inputs">
          <div className="panel__head">
            <h2 id="vat-inputs" className="panel__title">계산 방식 고르기</h2>
          </div>
          <div role="group" aria-label="계산 방식" style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
            {tabs.map(([key, label]) => (
              <button key={key} type="button" className={mode === key ? "btn btn--primary" : "btn"} aria-pressed={mode === key} onClick={() => setMode(key)}>
                {label}
              </button>
            ))}
          </div>
          {mode !== "simple" ? (
            <div className="field">
              <label className="field__label" htmlFor="vat-amount">{mode === "supply" ? "공급가액 (원, 부가세 뺀 금액)" : "합계금액 (원, 부가세 포함)"}</label>
              <input id="vat-amount" className="input" type="text" inputMode="numeric" autoComplete="off" value={amount} aria-invalid={!okAmount} onChange={(e) => setAmount(e.target.value.trim())} />
              <p className="field__hint">{mode === "supply" ? "물건·서비스 값 자체예요. 여기에 10%가 붙어요." : "영수증에 찍힌 총 결제금액이에요. 11로 나눈 값이 부가세예요."}</p>
            </div>
          ) : (
            <div className="field-grid field-grid--2">
              <div className="field">
                <label className="field__label" htmlFor="vat-sales">1년 공급대가 (원)</label>
                <input id="vat-sales" className="input" type="text" inputMode="numeric" autoComplete="off" value={sales} aria-invalid={!(s > 0)} onChange={(e) => setSales(e.target.value.trim())} />
                <p className="field__hint">부가세를 포함해 손님에게 받은 매출 합계예요.</p>
              </div>
              <div className="field">
                <label className="field__label" htmlFor="vat-purchase">세금계산서 받은 매입 (원)</label>
                <input id="vat-purchase" className="input" type="text" inputMode="numeric" autoComplete="off" value={purchase} aria-invalid={!(p >= 0)} onChange={(e) => setPurchase(e.target.value.trim())} />
                <p className="field__hint">세금계산서·신용카드로 증빙된 매입의 공급대가(부가세 포함)예요.</p>
              </div>
              <div className="field">
                <label className="field__label" htmlFor="vat-ratio">업종</label>
                <select id="vat-ratio" className="input" value={ratio} onChange={(e) => setRatio(e.target.value)}>
                  {INDUSTRIES.map(([name, r]) => (
                    <option key={name} value={String(r)}>{name} (부가가치율 {r * 100}%)</option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </section>
      </div>
      <aside className="calc__result" aria-labelledby="vat-result">
        <section className="panel panel--result">
          {mode !== "simple" ? (
            <>
              <h2 id="vat-result" className="panel__title">부가가치세</h2>
              <div aria-live="polite" aria-atomic="true">
                {okAmount ? (
                  <>
                    <p className="result__value">{formatWon(vat)}</p>
                    <ul className="result__list">
                      <li>공급가액 {formatWon(supply)}</li>
                      <li>부가세 {formatWon(vat)}</li>
                      <li>합계금액 {formatWon(total)}</li>
                    </ul>
                  </>
                ) : (
                  <p className="result__sub">1원 이상의 금액을 숫자만 입력해 주세요.</p>
                )}
              </div>
            </>
          ) : (
            <>
              <h2 id="vat-result" className="panel__title">예상 납부세액 (1년치)</h2>
              <div aria-live="polite" aria-atomic="true">
                {okSimple ? (
                  <>
                    <p className="result__value">{exempt ? "0원 (납부의무 면제)" : formatWon(taxInvoice)}</p>
                    <ul className="result__list">
                      <li>매출세액 {formatWon(gross)} (공급대가 × {Number(ratio) * 100}% × 10%)</li>
                      <li>매입세액공제 {formatWon(credit)} (매입 공급대가 × 0.5%)</li>
                      <li>{exempt ? "공급대가가 4,800만 원 미만이라 납부의무가 면제돼요. 신고는 해야 해요." : "공급대가가 4,800만 원 이상이라 납부해요."}</li>
                    </ul>
                  </>
                ) : (
                  <p className="result__sub">1년 공급대가를 1원 이상 넣고, 숫자만 입력해 주세요.</p>
                )}
              </div>
            </>
          )}
          <p className="result__note">
            어림 계산이에요. 예정고지, 의제매입세액공제, 전자신고세액공제, 가산세는 반영하지 않았어요. 실제 신고는 홈택스에서 확인해요.
          </p>
        </section>
      </aside>
    </div>
  );
}
