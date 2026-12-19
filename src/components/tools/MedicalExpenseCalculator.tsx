"use client";

import { useState } from "react";

const won = new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 0 });
const formatWon = (value: number) => `${won.format(Math.round(value))}원`;
const digits = (text: string) => text.replace(/,/g, "").trim();
const isInt = (text: string) => text.trim() === "" || /^\d{1,9}$/.test(digits(text));
const toWon = (text: string) => (text.trim() === "" ? 0 : Number(digits(text)) * 10_000);

export const MEDICAL_CAP = 7_000_000;

/** 소득세법 제59조의4 제2항: 3% 문턱은 일반 → 본인 등 → 미숙아 → 난임 순서로 뺀다. */
export function medicalCredit(gross: number, general: number, self: number, premature: number, infertility: number) {
  const threshold = Math.floor(gross * 0.03);
  const base1 = Math.max(general - threshold, 0);
  const short1 = Math.max(threshold - general, 0);
  const counted1 = Math.min(base1, MEDICAL_CAP);
  const base2 = Math.max(self - short1, 0);
  const short2 = Math.max(short1 - self, 0);
  const base3 = Math.max(premature - short2, 0);
  const short3 = Math.max(short2 - premature, 0);
  const base4 = Math.max(infertility - short3, 0);
  const credit = Math.floor((counted1 + base2) * 0.15 + base3 * 0.2 + base4 * 0.3);
  return { threshold, counted1, capped: base1 > MEDICAL_CAP, base2, base3, base4, credit };
}

export function MedicalExpenseCalculator() {
  const [gross, setGross] = useState("");
  const [general, setGeneral] = useState("");
  const [self, setSelf] = useState("");
  const [premature, setPremature] = useState("");
  const [infertility, setInfertility] = useState("");

  const valid = [gross, general, self, premature, infertility].every(isInt);
  const grossOk = gross.trim() !== "" && isInt(gross);
  const hasMedical = [general, self, premature, infertility].some((v) => v.trim() !== "");
  const ready = valid && grossOk && hasMedical;
  const r = ready ? medicalCredit(toWon(gross), toWon(general), toWon(self), toWon(premature), toWon(infertility)) : null;
  const total = toWon(general) + toWon(self) + toWon(premature) + toWon(infertility);

  const fields: { id: string; label: string; hint: string; value: string; set: (v: string) => void }[] = [
    { id: "med-general", label: "배우자·7~64세 가족 의료비 (만원)", hint: "연 700만원 한도가 걸리는 칸이에요. 7세~64세 자녀·부모, 배우자의 병원비를 넣어요.", value: general, set: setGeneral },
    { id: "med-self", label: "본인·6세 이하·65세 이상·장애인 의료비 (만원)", hint: "한도 없는 칸이에요. 중증질환·희귀난치성질환·결핵 산정특례 대상자도 여기예요.", value: self, set: setSelf },
    { id: "med-premature", label: "미숙아·선천성이상아 의료비 (만원)", hint: "공제율 20%예요. 의료기관의 확인을 받은 치료비만 넣어요.", value: premature, set: setPremature },
    { id: "med-infertility", label: "난임시술비 (만원)", hint: "공제율 30%예요. 인공수정·체외수정 시술비와 그때 처방받은 약값이에요.", value: infertility, set: setInfertility },
  ];

  return (
    <div className="calc">
      <div className="calc__inputs">
        <section className="panel" aria-labelledby="med-inputs">
          <div className="panel__head">
            <h2 id="med-inputs" className="panel__title">총급여와 의료비 입력</h2>
          </div>
          <div className="field-grid field-grid--2">
            <div className="field">
              <label className="field__label" htmlFor="med-gross">올해 총급여 (만원)</label>
              <input id="med-gross" className="input" type="text" inputMode="numeric" autoComplete="off" placeholder="예: 5000" value={gross} aria-invalid={gross !== "" && !isInt(gross)} onChange={(e) => setGross(e.target.value)} />
              <p className="field__hint">비과세 소득을 뺀 총급여예요. 이 금액의 3%가 문턱이 돼요.</p>
            </div>
            {fields.map((f) => (
              <div className="field" key={f.id}>
                <label className="field__label" htmlFor={f.id}>{f.label}</label>
                <input id={f.id} className="input" type="text" inputMode="numeric" autoComplete="off" placeholder="없으면 비워 두세요" value={f.value} aria-invalid={!isInt(f.value)} onChange={(e) => f.set(e.target.value)} />
                <p className="field__hint">{f.hint}</p>
              </div>
            ))}
          </div>
          <p className="field__hint">실손보험금으로 돌려받은 금액은 빼고 넣어요. 안경·렌즈는 1명당 연 50만원, 산후조리원은 출산 1회 200만원까지만 먼저 잘라서 넣어요.</p>
        </section>
      </div>
      <aside className="calc__result" aria-labelledby="med-result">
        <section className="panel panel--result">
          <h2 id="med-result" className="panel__title">예상 의료비 세액공제</h2>
          <div aria-live="polite" aria-atomic="true">
            {!ready || !r ? (
              <p className="result__sub">{valid ? "총급여와 의료비를 숫자로 입력하면 공제액이 나와요." : "숫자만 입력해 주세요."}</p>
            ) : (
              <>
                <p className="result__value">{formatWon(r.credit)}</p>
                <ul className="result__list">
                  <li>총급여 3% 문턱 {formatWon(r.threshold)}</li>
                  <li>낸 의료비 합계 {formatWon(total)}</li>
                  {r.credit === 0 ? (
                    <li>의료비가 문턱보다 {formatWon(Math.max(r.threshold - total, 0))} 모자라 아직 공제가 없어요.</li>
                  ) : (
                    <>
                      <li>15% 공제 대상 {formatWon(r.counted1 + r.base2)}{r.capped ? " (일반 칸은 700만원 한도 적용)" : ""}</li>
                      {r.base3 > 0 && <li>20% 공제 대상(미숙아·선천성이상아) {formatWon(r.base3)}</li>}
                      {r.base4 > 0 && <li>30% 공제 대상(난임시술) {formatWon(r.base4)}</li>}
                      <li>지방소득세 10%를 더하면 환급 효과는 약 {formatWon(r.credit * 1.1)}</li>
                    </>
                  )}
                </ul>
              </>
            )}
          </div>
          <p className="result__note">
            참고용 어림값이에요. 의료비·보험료·교육비 세액공제를 합친 금액이 산출세액보다 크면 넘는 부분은 공제되지 않아요. 확정액은 국세청 간소화 자료와 회사 연말정산 결과로 확인하세요.
          </p>
        </section>
      </aside>
    </div>
  );
}
