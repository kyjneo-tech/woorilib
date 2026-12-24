"use client";

import { useState } from "react";

const won = new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 0 });
const formatWon = (value: number) => `${won.format(Math.round(value))}원`;
const digits = (text: string) => text.replace(/,/g, "").trim();
const isInt = (text: string) => text.trim() === "" || /^\d{1,10}$/.test(digits(text));
const toNum = (text: string) => (text.trim() === "" || !isInt(text) ? 0 : Number(digits(text)));

export const GENERAL_LIMIT = 1_000_000;
export const GENERAL_RATE = 0.12;
export const DISABLED_LIMIT = 1_000_000;
export const DISABLED_RATE = 0.15;

export function insuranceResult(general: number, disabled: number) {
  const generalBase = Math.min(Math.max(general, 0), GENERAL_LIMIT);
  const disabledBase = Math.min(Math.max(disabled, 0), DISABLED_LIMIT);
  const generalCredit = Math.floor(generalBase * GENERAL_RATE);
  const disabledCredit = Math.floor(disabledBase * DISABLED_RATE);
  const total = generalCredit + disabledCredit;
  const local = Math.floor(total / 10);
  return {
    generalBase,
    disabledBase,
    generalCredit,
    disabledCredit,
    total,
    local,
    generalRoom: Math.max(GENERAL_LIMIT - general, 0),
    disabledRoom: Math.max(DISABLED_LIMIT - disabled, 0),
  };
}

export function InsurancePremiumCreditCalculator() {
  const [general, setGeneral] = useState("");
  const [disabled, setDisabled] = useState("");

  const g = toNum(general);
  const d = toNum(disabled);
  const r = insuranceResult(g, d);
  const bad = !isInt(general) || !isInt(disabled);

  return (
    <div className="calc">
      <div className="calc__inputs">
        <section className="panel" aria-labelledby="ip-inputs">
          <div className="panel__head">
            <h2 id="ip-inputs" className="panel__title">올해 낸 보험료 입력</h2>
          </div>
          <p className="field__hint" style={{ marginBottom: 12 }}>
            2026년 1월 1일부터 12월 31일 사이에 실제로 낸 금액이에요. 본인과 기본공제 대상 가족이 피보험자인 보험만 더해 주세요. 쉼표는 있어도 없어도 돼요.
          </p>
          <div className="field-grid field-grid--2">
            <div className="field">
              <label className="field__label" htmlFor="ip-general">일반 보장성보험료 합계 (원)</label>
              <input id="ip-general" className="input" type="text" inputMode="numeric" autoComplete="off" placeholder="예: 1500000" value={general} aria-invalid={!isInt(general)} onChange={(e) => setGeneral(e.target.value)} />
              <p className="field__hint">생명·상해·질병보험, 실손의료보험, 자동차보험처럼 만기 환급금이 낸 보험료를 넘지 않는 보험이에요. 월 보험료는 12를 곱해 한 해 합계로 넣어요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="ip-disabled">장애인전용 보장성보험료 (원)</label>
              <input id="ip-disabled" className="input" type="text" inputMode="numeric" autoComplete="off" placeholder="없으면 비워 두세요" value={disabled} aria-invalid={!isInt(disabled)} onChange={(e) => setDisabled(e.target.value)} />
              <p className="field__hint">기본공제 대상 장애인이 피보험자나 수익자이고, 증권이나 영수증에 장애인전용으로 표시된 보험만 넣어요. 일반 보험료에는 넣지 마세요.</p>
            </div>
          </div>
          {bad ? <p className="result__sub">숫자만 입력해 주세요. 소수점이나 글자는 계산하지 않아요.</p> : null}
        </section>
      </div>
      <aside className="calc__result" aria-labelledby="ip-result">
        <section className="panel panel--result">
          <h2 id="ip-result" className="panel__title">예상 보험료 세액공제</h2>
          <div aria-live="polite" aria-atomic="true">
            <p className="result__value">{formatWon(r.total + r.local)}</p>
            <ul className="result__list">
              <li>일반 보장성: 인정 금액 {formatWon(r.generalBase)} × 12% = {formatWon(r.generalCredit)}</li>
              <li>장애인전용: 인정 금액 {formatWon(r.disabledBase)} × 15% = {formatWon(r.disabledCredit)}</li>
              <li>소득세 {formatWon(r.total)} 감소, 지방소득세 {formatWon(r.local)} 감소</li>
              <li>일반 한도까지 남은 금액 {formatWon(r.generalRoom)}{d > 0 ? `, 장애인전용 ${formatWon(r.disabledRoom)}` : ""}</li>
            </ul>
            {g > GENERAL_LIMIT ? <p className="result__sub">일반 보장성보험료가 한도 100만원을 넘었어요. 넘는 {formatWon(g - GENERAL_LIMIT)}은 공제되지 않아요.</p> : null}
          </div>
          <p className="result__note">
            참고용 어림값이에요. 공제액은 산출세액을 넘을 수 없고, 보험료 세액공제를 신청하면 표준세액공제 13만원을 따로 받을 수 없어요. 의료·교육·기부금 공제까지 합쳐 표준세액공제보다 유리한지 확인해 주세요.
          </p>
        </section>
      </aside>
    </div>
  );
}
