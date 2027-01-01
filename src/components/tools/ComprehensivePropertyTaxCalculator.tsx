"use client";

import { useState } from "react";
import { calcJongbu } from "@/lib/comprehensivePropertyTax";

const won = new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 0 });
const formatWon = (value: number) => `${won.format(Math.floor(value))}원`;
const num = (text: string) => (/^\d+$/.test(text.replace(/,/g, "")) ? Number(text.replace(/,/g, "")) : NaN);

export function ComprehensivePropertyTaxCalculator() {
  const [total, setTotal] = useState("1600000000");
  const [kind, setKind] = useState("one");
  const [age, setAge] = useState("50");
  const [hold, setHold] = useState("3");
  const [credit, setCredit] = useState("0");

  const t = num(total);
  const a = num(age);
  const h = num(hold);
  const c = num(credit);
  const ok = t > 0 && t <= 100_000_000_000 && a >= 0 && a <= 120 && h >= 0 && h <= 100 && c >= 0;
  const r = ok
    ? calcJongbu({ total: t, oneHouse: kind === "one", threePlus: kind === "three", age: a, holdYears: h, propertyTaxCredit: c })
    : null;

  return (
    <div className="calc">
      <div className="calc__inputs">
        <section className="panel" aria-labelledby="jb-inputs">
          <div className="panel__head">
            <h2 id="jb-inputs" className="panel__title">주택 정보 입력</h2>
          </div>
          <div className="field-grid field-grid--2">
            <div className="field">
              <label className="field__label" htmlFor="jb-total">공시가격 합계 (원)</label>
              <input id="jb-total" className="input" type="text" inputMode="numeric" autoComplete="off" value={total} aria-invalid={!(t > 0)} onChange={(e) => setTotal(e.target.value.trim())} />
              <p className="field__hint">6월 1일 기준 전국에 가진 주택의 공시가격을 모두 더해요. 공동명의는 내 지분만큼만 넣어요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="jb-kind">보유 유형</label>
              <select id="jb-kind" className="input" value={kind} onChange={(e) => setKind(e.target.value)}>
                <option value="one">1세대 1주택자 (12억원 공제)</option>
                <option value="two">1세대 1주택이 아닌 2주택 이하 (9억원 공제)</option>
                <option value="three">3주택 이상 (9억원 공제, 중과세율)</option>
              </select>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="jb-age">만 나이 (1세대 1주택만)</label>
              <input id="jb-age" className="input" type="text" inputMode="numeric" autoComplete="off" value={age} aria-invalid={!(a >= 0)} onChange={(e) => setAge(e.target.value.trim())} disabled={kind !== "one"} />
              <p className="field__hint">6월 1일 기준 만 나이예요. 60세 이상부터 공제가 있어요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="jb-hold">보유기간 (년, 1세대 1주택만)</label>
              <input id="jb-hold" className="input" type="text" inputMode="numeric" autoComplete="off" value={hold} aria-invalid={!(h >= 0)} onChange={(e) => setHold(e.target.value.trim())} disabled={kind !== "one"} />
              <p className="field__hint">6월 1일까지 채운 햇수예요. 5년 이상부터 공제가 있어요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="jb-credit">공제할 재산세액 (원)</label>
              <input id="jb-credit" className="input" type="text" inputMode="numeric" autoComplete="off" value={credit} aria-invalid={!(c >= 0)} onChange={(e) => setCredit(e.target.value.trim())} />
              <p className="field__hint">종부세 고지서에 &quot;공제할 재산세액&quot;으로 적혀 있어요. 모르면 0으로 두면 공제 전 금액이 나와요.</p>
            </div>
          </div>
        </section>
      </div>
      <aside className="calc__result" aria-labelledby="jb-result">
        <section className="panel panel--result">
          <h2 id="jb-result" className="panel__title">예상 종부세 + 농어촌특별세</h2>
          <div aria-live="polite" aria-atomic="true">
            {r ? (
              <>
                <p className="result__value">{formatWon(r.total)}</p>
                <ul className="result__list">
                  <li>공제금액 {formatWon(r.exemption)} → 과세표준 {formatWon(r.base)} (공정시장가액비율 60%)</li>
                  <li>세율 {(r.rate * 100).toFixed(1)}% 적용 산출세액 {formatWon(r.gross)}</li>
                  <li>재산세 공제 후 {formatWon(r.afterProperty)}</li>
                  <li>1세대 1주택 세액공제 {formatWon(r.creditAmount)} (공제율 {Math.round(r.creditRate * 100)}%, 나이 {Math.round(r.ageRate * 100)}% + 보유 {Math.round(r.holdRate * 100)}%, 합계 80% 한도)</li>
                  <li>종합부동산세 {formatWon(r.jongbu)}</li>
                  <li>농어촌특별세 {formatWon(r.nongteuk)} (종부세의 20%)</li>
                </ul>
                {r.base === 0 ? <p className="result__sub">공시가격 합계가 공제금액 이하라서 종부세가 없어요.</p> : null}
              </>
            ) : (
              <p className="result__sub">공시가격 합계와 나이·보유기간을 숫자만 입력해 주세요.</p>
            )}
          </div>
          <p className="result__note">
            2026년 귀속분(6월 1일 기준, 12월 납부) 어림 계산이에요. 세부담상한, 합산배제·임대주택 특례, 공동명의 1주택 특례, 법인, 토지분은 넣지 않았어요. 실제 금액은 국세청 고지서와 홈택스에서 확인해요.
          </p>
        </section>
      </aside>
    </div>
  );
}
