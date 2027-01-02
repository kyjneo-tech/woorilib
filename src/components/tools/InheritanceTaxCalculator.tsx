"use client";

import { useState } from "react";
import { calcInheritance, type SpouseMode } from "@/lib/inheritanceTax";

const won = new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 0 });
const formatWon = (value: number) => `${won.format(Math.floor(value))}원`;
const num = (text: string) => (/^\d+$/.test(text.replace(/,/g, "")) ? Number(text.replace(/,/g, "")) : NaN);

export function InheritanceTaxCalculator() {
  const [estate, setEstate] = useState("2000000000");
  const [gift, setGift] = useState("0");
  const [debt, setDebt] = useState("0");
  const [fin, setFin] = useState("0");
  const [kids, setKids] = useState("2");
  const [mode, setMode] = useState<SpouseMode>("with");
  const [share, setShare] = useState("0");

  const e = num(estate);
  const g = num(gift);
  const d = num(debt);
  const f = num(fin);
  const k = num(kids);
  const s = num(share);
  const needKid = mode !== "none" && !(k >= 1);
  const ok = e > 0 && e <= 1_000_000_000_000 && g >= 0 && d >= 0 && f >= 0 && k >= 0 && k <= 30 && s >= 0 && !needKid;
  const r = ok ? calcInheritance({ estate: e, priorGift: g, debt: d, netFinancial: f, children: k, spouse: mode, spouseShare: s }) : null;

  return (
    <div className="calc">
      <div className="calc__inputs">
        <section className="panel" aria-labelledby="it-inputs">
          <div className="panel__head">
            <h2 id="it-inputs" className="panel__title">상속 정보 입력</h2>
          </div>
          <div className="field-grid field-grid--2">
            <div className="field">
              <label className="field__label" htmlFor="it-estate">상속재산 평가액 (원)</label>
              <input id="it-estate" className="input" type="text" inputMode="numeric" autoComplete="off" value={estate} aria-invalid={!(e > 0)} onChange={(ev) => setEstate(ev.target.value.trim())} />
              <p className="field__hint">집, 예금, 주식 등 사망일 기준 평가액을 모두 더해요. 숫자만 넣어요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="it-debt">공과금·장례비·채무 (원)</label>
              <input id="it-debt" className="input" type="text" inputMode="numeric" autoComplete="off" value={debt} aria-invalid={!(d >= 0)} onChange={(ev) => setDebt(ev.target.value.trim())} />
              <p className="field__hint">대출, 미납 세금, 장례비처럼 상속재산에서 빼는 금액이에요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="it-gift">합산할 사전증여재산 (원)</label>
              <input id="it-gift" className="input" type="text" inputMode="numeric" autoComplete="off" value={gift} aria-invalid={!(g >= 0)} onChange={(ev) => setGift(ev.target.value.trim())} />
              <p className="field__hint">사망 전 상속인에게 10년 안에, 상속인이 아닌 사람에게 5년 안에 준 재산이에요. 없으면 0.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="it-fin">순금융재산 (원)</label>
              <input id="it-fin" className="input" type="text" inputMode="numeric" autoComplete="off" value={fin} aria-invalid={!(f >= 0)} onChange={(ev) => setFin(ev.target.value.trim())} />
              <p className="field__hint">예금·보험·주식 등에서 금융 채무를 뺀 금액이에요. 상속재산에 이미 포함된 금액을 넣어요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="it-mode">배우자</label>
              <select id="it-mode" className="input" value={mode} onChange={(ev) => setMode(ev.target.value as SpouseMode)}>
                <option value="with">배우자가 있고 자녀와 함께 상속</option>
                <option value="none">배우자 없음 (자녀 등이 상속)</option>
                <option value="alone">배우자 혼자 상속</option>
              </select>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="it-kids">자녀 수 (명)</label>
              <input id="it-kids" className="input" type="text" inputMode="numeric" autoComplete="off" value={kids} aria-invalid={!(k >= 0) || needKid} onChange={(ev) => setKids(ev.target.value.trim())} />
              <p className="field__hint">{needKid ? "배우자가 있으면 자녀를 1명 이상 넣어 주세요." : "자녀 1명당 5천만원 공제가 붙어요."}</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="it-share">배우자가 실제 받는 금액 (원)</label>
              <input id="it-share" className="input" type="text" inputMode="numeric" autoComplete="off" value={share} disabled={mode !== "with"} aria-invalid={!(s >= 0)} onChange={(ev) => setShare(ev.target.value.trim())} />
              <p className="field__hint">5억원 미만이면 5억원을 공제해요. 배우자 공제 한도까지 넣으면 공제가 커져요.</p>
            </div>
          </div>
        </section>
      </div>
      <aside className="calc__result" aria-labelledby="it-result">
        <section className="panel panel--result">
          <h2 id="it-result" className="panel__title">예상 상속세 (산출세액)</h2>
          <div aria-live="polite" aria-atomic="true">
            {r ? (
              <>
                <p className="result__value">{formatWon(r.tax)}</p>
                <ul className="result__list">
                  <li>상속세 과세가액 {formatWon(r.taxable)}</li>
                  <li>기초공제 2억원 + 자녀공제 = {formatWon(r.basic)}, 일괄공제 5억원과 비교한 공제 {formatWon(r.lump)}</li>
                  <li>배우자 상속공제 {formatWon(r.spouseDeduction)}{mode !== "none" ? ` (한도 ${formatWon(r.spouseLimit)})` : ""}</li>
                  <li>금융재산 상속공제 {formatWon(r.financial)}</li>
                  <li>공제 합계 {formatWon(r.totalDeduction)} → 과세표준 {formatWon(r.base)}</li>
                  <li>적용 세율 {Math.round(r.rate * 100)}%</li>
                </ul>
                {r.base === 0 ? <p className="result__sub">공제가 과세가액보다 커서 낼 상속세가 없어요.</p> : null}
              </>
            ) : (
              <p className="result__sub">{needKid ? "배우자가 있으면 자녀 수를 1명 이상으로 넣어 주세요." : "숫자만 입력해 주세요."}</p>
            )}
          </div>
          <p className="result__note">
            어림 계산이에요. 미성년자·65세 이상·장애인 인적공제, 동거주택·가업·영농 상속공제, 종합한도, 신고세액공제, 연대납세·연부연납은 넣지 않았어요. 실제 세액은 세무서나 세무사와 확인해요.
          </p>
        </section>
      </aside>
    </div>
  );
}
