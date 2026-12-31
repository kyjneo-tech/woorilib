"use client";

import { useState } from "react";

const won = new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 0 });
const formatWon = (value: number) => `${won.format(Math.floor(value))}원`;
const num = (text: string) => (/^\d+$/.test(text.replace(/,/g, "")) ? Number(text.replace(/,/g, "")) : NaN);

export function propertyTaxRatio(price: number, oneHouse: boolean) {
  if (!oneHouse) return 0.6;
  if (price <= 300_000_000) return 0.43;
  if (price <= 600_000_000) return 0.44;
  return 0.45;
}

export function propertyTaxBase(base: number, special: boolean) {
  if (special) {
    if (base <= 60_000_000) return base * 0.0005;
    if (base <= 150_000_000) return 30_000 + (base - 60_000_000) * 0.001;
    if (base <= 300_000_000) return 120_000 + (base - 150_000_000) * 0.002;
    return 420_000 + (base - 300_000_000) * 0.0035;
  }
  if (base <= 60_000_000) return base * 0.001;
  if (base <= 150_000_000) return 60_000 + (base - 60_000_000) * 0.0015;
  if (base <= 300_000_000) return 195_000 + (base - 150_000_000) * 0.0025;
  return 570_000 + (base - 300_000_000) * 0.004;
}

export function calcPropertyTax(price: number, oneHouse: boolean, urban: boolean) {
  const ratio = propertyTaxRatio(price, oneHouse);
  const base = Math.floor(price * ratio);
  const special = oneHouse && price <= 900_000_000;
  const tax = Math.floor(propertyTaxBase(base, special));
  const urbanTax = urban ? Math.floor(base * 0.0014) : 0;
  const edu = Math.floor(tax * 0.2);
  return { ratio, base, special, tax, urbanTax, edu, total: tax + urbanTax + edu };
}

export function PropertyTaxCalculator() {
  const [price, setPrice] = useState("300000000");
  const [one, setOne] = useState("1");
  const [urban, setUrban] = useState("1");

  const p = num(price);
  const ok = p > 0 && p <= 100_000_000_000;
  const r = ok ? calcPropertyTax(p, one === "1", urban === "1") : null;

  return (
    <div className="calc">
      <div className="calc__inputs">
        <section className="panel" aria-labelledby="pt-inputs">
          <div className="panel__head">
            <h2 id="pt-inputs" className="panel__title">주택 정보 입력</h2>
          </div>
          <div className="field-grid field-grid--2">
            <div className="field">
              <label className="field__label" htmlFor="pt-price">공시가격 (원)</label>
              <input id="pt-price" className="input" type="text" inputMode="numeric" autoComplete="off" value={price} aria-invalid={!(p > 0)} onChange={(e) => setPrice(e.target.value.trim())} />
              <p className="field__hint">부동산공시가격 알리미에 나오는 올해 주택 공시가격이에요. 시세가 아니에요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="pt-one">1세대 1주택 해당 여부</label>
              <select id="pt-one" className="input" value={one} onChange={(e) => setOne(e.target.value)}>
                <option value="1">해당해요 (과세기준일 6월 1일 기준)</option>
                <option value="0">해당하지 않아요 (다주택 등)</option>
              </select>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="pt-urban">도시지역분 포함</label>
              <select id="pt-urban" className="input" value={urban} onChange={(e) => setUrban(e.target.value)}>
                <option value="1">포함해요 (도시지역 주택)</option>
                <option value="0">포함하지 않아요</option>
              </select>
            </div>
          </div>
        </section>
      </div>
      <aside className="calc__result" aria-labelledby="pt-result">
        <section className="panel panel--result">
          <h2 id="pt-result" className="panel__title">예상 재산세 합계 (연간)</h2>
          <div aria-live="polite" aria-atomic="true">
            {r ? (
              <>
                <p className="result__value">{formatWon(r.total)}</p>
                <ul className="result__list">
                  <li>공정시장가액비율 {Math.round(r.ratio * 100)}% → 과세표준 {formatWon(r.base)}</li>
                  <li>재산세 {formatWon(r.tax)} ({r.special ? "1세대 1주택 특례세율" : "표준세율"})</li>
                  <li>도시지역분 {formatWon(r.urbanTax)} (과세표준의 0.14%)</li>
                  <li>지방교육세 {formatWon(r.edu)} (재산세의 20%)</li>
                  <li>7월 {formatWon(r.total / 2)} · 9월 {formatWon(r.total / 2)} (반반 나눠 낼 때)</li>
                </ul>
              </>
            ) : (
              <p className="result__sub">공시가격을 숫자만 입력해 주세요.</p>
            )}
          </div>
          <p className="result__note">
            어림 계산이에요. 세부담상한(직전 연도 세액의 105·110·130%), 감면, 조례에 따른 세율 가감, 소방분 지역자원시설세는 반영하지 않았어요. 실제 금액은 고지서와 위택스에서 확인해요.
          </p>
        </section>
      </aside>
    </div>
  );
}
