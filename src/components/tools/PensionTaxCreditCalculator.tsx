"use client";

import { useState } from "react";

const won = new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 0 });
const formatWon = (value: number) => `${won.format(Math.round(value))}원`;
const digits = (text: string) => text.replace(/,/g, "").trim();
const isInt = (text: string) => /^\d{1,12}$/.test(digits(text));

export const PENSION_SAVING_CAP = 6_000_000;
export const PENSION_TOTAL_CAP = 9_000_000;
export const PENSION_PAY_CAP = 18_000_000;

export function pensionCreditRate(gross: number, composite: number | null) {
  const high = gross <= 55_000_000 && (composite === null || composite <= 45_000_000);
  return high ? 0.15 : 0.12;
}

export function pensionCredit(saving: number, irp: number, gross: number, composite: number | null, tax: number | null) {
  const countedSaving = Math.min(saving, PENSION_SAVING_CAP);
  const counted = Math.min(countedSaving + irp, PENSION_TOTAL_CAP);
  const rate = pensionCreditRate(gross, composite);
  const raw = Math.floor(counted * rate);
  const credit = tax === null ? raw : Math.min(raw, tax);
  const local = Math.floor(credit / 10);
  return { counted, rate, raw, credit, local, capped: credit < raw, room: PENSION_TOTAL_CAP - counted };
}

export function PensionTaxCreditCalculator() {
  const [gross, setGross] = useState("");
  const [composite, setComposite] = useState("");
  const [saving, setSaving] = useState("");
  const [irp, setIrp] = useState("");
  const [tax, setTax] = useState("");

  const grossOk = isInt(gross);
  const g = grossOk ? Number(digits(gross)) * 10_000 : NaN;
  const compositeOk = composite.trim() === "" || isInt(composite);
  const c = composite.trim() === "" ? null : compositeOk ? Number(digits(composite)) * 10_000 : null;
  const savingOk = saving.trim() === "" || isInt(saving);
  const irpOk = irp.trim() === "" || isInt(irp);
  const taxOk = tax.trim() === "" || isInt(tax);
  const s = saving.trim() === "" || !savingOk ? 0 : Number(digits(saving)) * 10_000;
  const i = irp.trim() === "" || !irpOk ? 0 : Number(digits(irp)) * 10_000;
  const t = tax.trim() === "" || !taxOk ? null : Number(digits(tax)) * 10_000;
  const hasPay = saving.trim() !== "" || irp.trim() !== "";
  const ready = grossOk && compositeOk && savingOk && irpOk && taxOk && hasPay;
  const result = ready ? pensionCredit(s, i, g, c, t) : null;
  const payTotal = s + i;

  return (
    <div className="calc">
      <div className="calc__inputs">
        <section className="panel" aria-labelledby="ptc-inputs">
          <div className="panel__head">
            <h2 id="ptc-inputs" className="panel__title">소득과 납입액 입력</h2>
          </div>
          <div className="field-grid field-grid--2">
            <div className="field">
              <label className="field__label" htmlFor="ptc-gross">올해 총급여 (만원)</label>
              <input id="ptc-gross" className="input" type="text" inputMode="numeric" autoComplete="off" placeholder="예: 5000" value={gross} aria-invalid={gross !== "" && !grossOk} onChange={(e) => setGross(e.target.value)} />
              <p className="field__hint">원천징수영수증이나 급여명세서의 총급여예요. 비과세 소득은 빠져 있어요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="ptc-composite">종합소득금액 (만원, 선택)</label>
              <input id="ptc-composite" className="input" type="text" inputMode="numeric" autoComplete="off" placeholder="근로소득 외 소득이 있을 때만" value={composite} aria-invalid={!compositeOk} onChange={(e) => setComposite(e.target.value)} />
              <p className="field__hint">사업·임대 소득 등이 함께 있으면 4,500만원 기준으로 공제율이 정해져요. 급여만 있으면 비워 두세요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="ptc-saving">연금저축 납입액 (만원)</label>
              <input id="ptc-saving" className="input" type="text" inputMode="numeric" autoComplete="off" placeholder="예: 600" value={saving} aria-invalid={!savingOk} onChange={(e) => setSaving(e.target.value)} />
              <p className="field__hint">올해 1월~12월에 본인이 낸 금액이에요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="ptc-irp">IRP·퇴직연금 본인 납입액 (만원)</label>
              <input id="ptc-irp" className="input" type="text" inputMode="numeric" autoComplete="off" placeholder="예: 300" value={irp} aria-invalid={!irpOk} onChange={(e) => setIrp(e.target.value)} />
              <p className="field__hint">회사가 넣어 준 돈, 퇴직금 이전, 다른 연금계좌에서 옮겨 온 돈은 빼고 적어요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="ptc-tax">공제 전 남은 산출세액 (만원, 선택)</label>
              <input id="ptc-tax" className="input" type="text" inputMode="numeric" autoComplete="off" placeholder="모르면 비워 두세요" value={tax} aria-invalid={!taxOk} onChange={(e) => setTax(e.target.value)} />
              <p className="field__hint">내야 할 세금이 공제액보다 적으면 그만큼만 돌려받아요. 입력하면 그 한도까지 반영해요.</p>
            </div>
          </div>
        </section>
      </div>
      <aside className="calc__result" aria-labelledby="ptc-result">
        <section className="panel panel--result">
          <h2 id="ptc-result" className="panel__title">예상 연금계좌 세액공제</h2>
          <div aria-live="polite" aria-atomic="true">
            {!result ? (
              <p className="result__sub">총급여와 납입액을 숫자로 입력하면 공제액이 나와요.</p>
            ) : (
              <>
                <p className="result__value">{formatWon(result.credit + result.local)}</p>
                <ul className="result__list">
                  <li>소득세 세액공제 {formatWon(result.credit)} + 지방소득세 {formatWon(result.local)}</li>
                  <li>공제 대상으로 인정되는 납입액 {formatWon(result.counted)} (낸 돈 {formatWon(payTotal)})</li>
                  <li>적용 공제율 {Math.round(result.rate * 100)}% (지방소득세 포함 {result.rate === 0.15 ? "16.5" : "13.2"}%)</li>
                  {result.capped ? <li>산출세액이 작아 공제액이 {formatWon(result.raw)}에서 {formatWon(result.credit)}으로 줄었어요</li> : null}
                  {result.room > 0 ? <li>한도까지 {formatWon(result.room)} 더 넣으면 약 {formatWon(Math.floor(result.room * result.rate * 1.1))}이 더 줄어요</li> : <li>세액공제 한도 900만원을 다 채웠어요</li>}
                  {payTotal > PENSION_PAY_CAP ? <li>연금계좌 납입 한도(연 1,800만원)를 넘었어요</li> : null}
                </ul>
              </>
            )}
          </div>
          <p className="result__note">
            참고용 어림값이에요. 연금저축은 600만원, 연금저축 600만원 이내 금액과 IRP를 합쳐 900만원까지만 공제 대상이에요. 12월 31일까지 입금이 끝난 금액만 올해 몫이에요.
          </p>
        </section>
      </aside>
    </div>
  );
}
