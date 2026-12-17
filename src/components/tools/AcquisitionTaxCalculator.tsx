"use client";

import { useState } from "react";

const won = new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 0 });
const formatWon = (value: number) => `${won.format(Math.floor(value))}원`;
const num = (text: string) => (/^\d+$/.test(text.replace(/,/g, "")) ? Number(text.replace(/,/g, "")) : NaN);

const KINDS: string[] = [
  "무주택자 또는 1주택(일시적 2주택 포함)",
  "조정대상지역 2주택째 · 비조정지역 3주택째 (8% 중과)",
  "조정대상지역 3주택째 이상 · 비조정지역 4주택째 이상 (12% 중과)",
];

export function acquisitionRate(kind: number, price: number) {
  if (kind === 1) return 0.08;
  if (kind === 2) return 0.12;
  if (price <= 600_000_000) return 0.01;
  if (price <= 900_000_000) return ((price * 2) / 300_000_000 - 3) / 100;
  return 0.03;
}

export function AcquisitionTaxCalculator() {
  const [kind, setKind] = useState("0");
  const [price, setPrice] = useState("500000000");
  const [big, setBig] = useState("0");

  const p = num(price);
  const k = Number(kind);
  const ok = p > 0 && p <= 100_000_000_000;
  const rate = ok ? acquisitionRate(k, p) : 0;
  const acq = ok ? Math.floor(p * rate) : 0;
  const eduRate = k === 0 ? rate * 0.1 : 0.004;
  const edu = ok ? Math.floor(p * eduRate) : 0;
  const farmRate = k === 0 ? (big === "1" ? 0.002 : 0) : k === 1 ? 0.006 : 0.01;
  const farm = ok ? Math.floor(p * farmRate) : 0;
  const total = acq + edu + farm;

  return (
    <div className="calc">
      <div className="calc__inputs">
        <section className="panel" aria-labelledby="acq-inputs">
          <div className="panel__head">
            <h2 id="acq-inputs" className="panel__title">주택 정보 입력</h2>
          </div>
          <div className="field-grid field-grid--2">
            <div className="field">
              <label className="field__label" htmlFor="acq-kind">취득 후 보유 주택 수</label>
              <select id="acq-kind" className="input" value={kind} onChange={(e) => setKind(e.target.value)}>
                {KINDS.map((name, i) => (
                  <option key={name} value={String(i)}>{name}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="acq-price">취득가액 (원)</label>
              <input id="acq-price" className="input" type="text" inputMode="numeric" autoComplete="off" value={price} aria-invalid={!(p > 0)} onChange={(e) => setPrice(e.target.value.trim())} />
              <p className="field__hint">유상 매매는 실제 거래가액이에요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="acq-size">전용면적</label>
              <select id="acq-size" className="input" value={big} onChange={(e) => setBig(e.target.value)}>
                <option value="0">85㎡ 이하</option>
                <option value="1">85㎡ 초과</option>
              </select>
            </div>
          </div>
        </section>
      </div>
      <aside className="calc__result" aria-labelledby="acq-result">
        <section className="panel panel--result">
          <h2 id="acq-result" className="panel__title">예상 취득세 합계</h2>
          <div aria-live="polite" aria-atomic="true">
            {ok ? (
              <>
                <p className="result__value">{formatWon(total)}</p>
                <ul className="result__list">
                  <li>취득세 {formatWon(acq)} (세율 {(rate * 100).toFixed(2)}%)</li>
                  <li>지방교육세 {formatWon(edu)} ({(eduRate * 100).toFixed(2)}%)</li>
                  <li>농어촌특별세 {formatWon(farm)} ({(farmRate * 100).toFixed(2)}%)</li>
                  <li>취득가액 대비 {((total / p) * 100).toFixed(2)}%</li>
                </ul>
              </>
            ) : (
              <p className="result__sub">취득가액을 숫자만 입력해 주세요.</p>
            )}
          </div>
          <p className="result__note">
            어림 계산이에요. 생애최초 감면, 증여·상속 취득, 법인, 면제 대상, 중과 예외는 반영하지 않았어요. 신고 전 위택스나 법무사에게 확인해요.
          </p>
        </section>
      </aside>
    </div>
  );
}
