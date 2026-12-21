"use client";

import { useState } from "react";

const won = new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 0 });
const formatWon = (value: number) => `${won.format(Math.round(value))}원`;
const digits = (text: string) => text.replace(/,/g, "").trim();
const isInt = (text: string) => /^\d{1,12}$/.test(digits(text));
const man = (text: string) => (text.trim() === "" || !isInt(text) ? 0 : Number(digits(text)) * 10_000);

export const EDU_RATE = 0.15;
export const EDU_CAP_SCHOOL = 3_000_000;
export const EDU_CAP_COLLEGE = 9_000_000;
export const EDU_UNIFORM_CAP = 500_000;
export const EDU_FIELD_TRIP_CAP = 300_000;

export type ChildKind = "school" | "college";

export function childCounted(kind: ChildKind, paid: number, uniform: number, trip: number) {
  if (kind === "college") return Math.min(paid, EDU_CAP_COLLEGE);
  const uniformExcess = Math.max(0, uniform - EDU_UNIFORM_CAP);
  const tripExcess = Math.max(0, trip - EDU_FIELD_TRIP_CAP);
  const base = Math.max(0, paid - uniformExcess - tripExcess);
  return Math.min(base, EDU_CAP_SCHOOL);
}

export function educationCredit(counted: number, tax: number | null) {
  const raw = Math.floor(counted * EDU_RATE);
  const credit = tax === null ? raw : Math.min(raw, tax);
  const local = Math.floor(credit / 10);
  return { raw, credit, local, capped: credit < raw };
}

type Child = { kind: ChildKind; paid: string; uniform: string; trip: string };
const emptyChild = (): Child => ({ kind: "school", paid: "", uniform: "", trip: "" });

export function EducationTaxCreditCalculator() {
  const [self, setSelf] = useState("");
  const [special, setSpecial] = useState("");
  const [tax, setTax] = useState("");
  const [children, setChildren] = useState<Child[]>([emptyChild()]);

  const update = (index: number, patch: Partial<Child>) =>
    setChildren((list) => list.map((c, i) => (i === index ? { ...c, ...patch } : c)));

  const fields = [self, special, tax, ...children.flatMap((c) => [c.paid, c.uniform, c.trip])];
  const allOk = fields.every((f) => f.trim() === "" || isInt(f));
  const taxValue = tax.trim() === "" ? null : man(tax);

  const rows = children.map((c) => {
    const paid = man(c.paid);
    const counted = childCounted(c.kind, paid, c.kind === "school" ? man(c.uniform) : 0, c.kind === "school" ? man(c.trip) : 0);
    return { paid, counted, kind: c.kind };
  });
  const selfPaid = man(self);
  const specialPaid = man(special);
  const countedTotal = rows.reduce((sum, r) => sum + r.counted, 0) + selfPaid + specialPaid;
  const paidTotal = rows.reduce((sum, r) => sum + r.paid, 0) + selfPaid + specialPaid;
  const hasInput = fields.slice(0, 2).some((f) => f.trim() !== "") || children.some((c) => c.paid.trim() !== "");
  const result = allOk && hasInput ? educationCredit(countedTotal, taxValue) : null;

  return (
    <div className="calc">
      <div className="calc__inputs">
        <section className="panel" aria-labelledby="edu-inputs">
          <div className="panel__head">
            <h2 id="edu-inputs" className="panel__title">교육비 입력 (만원 단위)</h2>
          </div>
          <div className="field-grid field-grid--2">
            <div className="field">
              <label className="field__label" htmlFor="edu-self">본인 교육비 (만원)</label>
              <input id="edu-self" className="input" type="text" inputMode="numeric" autoComplete="off" placeholder="대학원·직업훈련·학자금 상환" value={self} aria-invalid={self !== "" && !isInt(self)} onChange={(e) => setSelf(e.target.value)} />
              <p className="field__hint">본인 몫은 한도가 없어요. 학자금 대출은 원리금을 갚은 금액만 넣어요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="edu-special">장애인 특수교육비 (만원)</label>
              <input id="edu-special" className="input" type="text" inputMode="numeric" autoComplete="off" placeholder="해당할 때만" value={special} aria-invalid={special !== "" && !isInt(special)} onChange={(e) => setSpecial(e.target.value)} />
              <p className="field__hint">기본공제대상 장애인의 재활교육비예요. 지원금을 받았다면 뺀 금액을 넣어요.</p>
            </div>
          </div>
          {children.map((c, index) => (
            <fieldset className="field-grid field-grid--2" key={index} style={{ border: 0, padding: 0, margin: "16px 0 0", minWidth: 0 }}>
              <legend className="field__label">가족 {index + 1} (자녀·배우자·형제자매 등)</legend>
              <div className="field">
                <label className="field__label" htmlFor={`edu-kind-${index}`}>학교 구분</label>
                <select id={`edu-kind-${index}`} className="select" value={c.kind} onChange={(e) => update(index, { kind: e.target.value as ChildKind })}>
                  <option value="school">취학 전 아동·초·중·고등학생 (연 300만원 한도)</option>
                  <option value="college">대학생 (연 900만원 한도)</option>
                </select>
              </div>
              <div className="field">
                <label className="field__label" htmlFor={`edu-paid-${index}`}>올해 낸 교육비 합계 (만원)</label>
                <input id={`edu-paid-${index}`} className="input" type="text" inputMode="numeric" autoComplete="off" placeholder="예: 250" value={c.paid} aria-invalid={c.paid !== "" && !isInt(c.paid)} onChange={(e) => update(index, { paid: e.target.value })} />
              </div>
              {c.kind === "school" ? (
                <>
                  <div className="field">
                    <label className="field__label" htmlFor={`edu-uniform-${index}`}>이 중 교복 구입비 (만원)</label>
                    <input id={`edu-uniform-${index}`} className="input" type="text" inputMode="numeric" autoComplete="off" placeholder="중·고등학생만, 연 50만원까지" value={c.uniform} aria-invalid={c.uniform !== "" && !isInt(c.uniform)} onChange={(e) => update(index, { uniform: e.target.value })} />
                  </div>
                  <div className="field">
                    <label className="field__label" htmlFor={`edu-trip-${index}`}>이 중 현장체험학습비 (만원)</label>
                    <input id={`edu-trip-${index}`} className="input" type="text" inputMode="numeric" autoComplete="off" placeholder="연 30만원까지" value={c.trip} aria-invalid={c.trip !== "" && !isInt(c.trip)} onChange={(e) => update(index, { trip: e.target.value })} />
                  </div>
                </>
              ) : null}
            </fieldset>
          ))}
          <p style={{ marginTop: 12 }}>
            <button type="button" className="button button--ghost" onClick={() => setChildren((list) => (list.length < 5 ? [...list, emptyChild()] : list))} disabled={children.length >= 5}>가족 추가</button>
            {children.length > 1 ? (
              <button type="button" className="button button--ghost" style={{ marginLeft: 8 }} onClick={() => setChildren((list) => list.slice(0, -1))}>마지막 가족 빼기</button>
            ) : null}
          </p>
          <div className="field" style={{ marginTop: 16 }}>
            <label className="field__label" htmlFor="edu-tax">공제 전 남은 산출세액 (만원, 선택)</label>
            <input id="edu-tax" className="input" type="text" inputMode="numeric" autoComplete="off" placeholder="모르면 비워 두세요" value={tax} aria-invalid={tax !== "" && !isInt(tax)} onChange={(e) => setTax(e.target.value)} />
            <p className="field__hint">낼 세금이 공제액보다 적으면 그만큼만 줄어들어요. 입력하면 그 한도까지 반영해요.</p>
          </div>
        </section>
      </div>
      <aside className="calc__result" aria-labelledby="edu-result">
        <section className="panel panel--result">
          <h2 id="edu-result" className="panel__title">예상 교육비 세액공제</h2>
          <div aria-live="polite" aria-atomic="true">
            {!allOk ? (
              <p className="result__sub">숫자만 입력해 주세요.</p>
            ) : !result ? (
              <p className="result__sub">교육비를 입력하면 공제액이 나와요.</p>
            ) : (
              <>
                <p className="result__value">{formatWon(result.credit + result.local)}</p>
                <ul className="result__list">
                  <li>소득세 세액공제 {formatWon(result.credit)} + 지방소득세 {formatWon(result.local)}</li>
                  <li>공제 대상으로 인정되는 금액 {formatWon(countedTotal)} (낸 돈 {formatWon(paidTotal)}) × 15%</li>
                  {rows.map((r, i) =>
                    r.paid > 0 ? (
                      <li key={i}>가족 {i + 1}: {formatWon(r.paid)} 중 {formatWon(r.counted)} 인정{r.counted < r.paid ? ` (한도·항목 상한으로 ${formatWon(r.paid - r.counted)} 제외)` : ""}</li>
                    ) : null,
                  )}
                  {result.capped ? <li>산출세액이 작아 공제액이 {formatWon(result.raw)}에서 {formatWon(result.credit)}으로 줄었어요</li> : null}
                </ul>
              </>
            )}
          </div>
          <p className="result__note">
            참고용 어림값이에요. 의료비·보험료·교육비 등 세액공제 합계가 산출세액을 넘으면 넘는 부분은 공제되지 않아요. 교육비 공제를 신청하면 표준세액공제(연 13만원)는 받을 수 없어요.
          </p>
        </section>
      </aside>
    </div>
  );
}
