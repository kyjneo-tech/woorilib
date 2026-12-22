"use client";

import { useState } from "react";

const won = new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 0 });
const formatWon = (value: number) => `${won.format(Math.round(value))}원`;
const digits = (text: string) => text.replace(/,/g, "").trim();
const isInt = (text: string) => /^\d{1,12}$/.test(digits(text));
const man = (text: string) => (text.trim() === "" || !isInt(text) ? 0 : Number(digits(text)) * 10_000);

export const HOUSING_RATE = 0.4;
export const SAVINGS_BASE_CAP = 3_000_000;
export const SMALL_CAP = 4_000_000;

export const LOAN_TYPES = [
  { value: "none", label: "주택담보대출 이자 없음", cap: 0 },
  { value: "fixed-amort", label: "15년 이상 · 고정금리 + 비거치식 분할상환 (한도 2,000만원)", cap: 20_000_000 },
  { value: "one-of", label: "15년 이상 · 고정금리 또는 비거치식 분할상환 (한도 1,800만원)", cap: 18_000_000 },
  { value: "plain15", label: "15년 이상 · 둘 다 아님 (한도 800만원)", cap: 8_000_000 },
  { value: "ten", label: "10년 이상 · 고정금리 또는 비거치식 분할상환 (한도 600만원)", cap: 6_000_000 },
] as const;

export const BRACKETS = [
  { rate: 0.06, label: "과세표준 1,400만원 이하 · 6%" },
  { rate: 0.15, label: "1,400만~5,000만원 · 15%" },
  { rate: 0.24, label: "5,000만~8,800만원 · 24%" },
  { rate: 0.35, label: "8,800만원~1.5억원 · 35%" },
  { rate: 0.38, label: "1.5억~3억원 · 38%" },
  { rate: 0.4, label: "3억~5억원 · 40%" },
  { rate: 0.42, label: "5억~10억원 · 42%" },
  { rate: 0.45, label: "10억원 초과 · 45%" },
] as const;

export function housingDeduction(rentRepaid: number, savings: number, savingsEligible: boolean, interest: number, loanCap: number) {
  const rentPart = Math.floor(rentRepaid * HOUSING_RATE);
  const savingsPart = savingsEligible ? Math.floor(Math.min(savings, SAVINGS_BASE_CAP) * HOUSING_RATE) : 0;
  const small = Math.min(rentPart + savingsPart, SMALL_CAP);
  const total = loanCap > 0 ? Math.min(small + interest, loanCap) : small;
  const interestPart = total - small;
  return { rentPart, savingsPart, small, interestPart, total };
}

export function HousingFundDeductionCalculator() {
  const [rent, setRent] = useState("");
  const [savings, setSavings] = useState("");
  const [eligible, setEligible] = useState("yes");
  const [interest, setInterest] = useState("");
  const [loan, setLoan] = useState("none");
  const [bracket, setBracket] = useState("0.15");

  const fields = [rent, savings, interest];
  const allOk = fields.every((f) => f.trim() === "" || isInt(f));
  const hasInput = fields.some((f) => f.trim() !== "");
  const loanCap = LOAN_TYPES.find((l) => l.value === loan)?.cap ?? 0;
  const r = housingDeduction(man(rent), man(savings), eligible === "yes", man(interest), loanCap);
  const rate = Number(bracket);
  const income = Math.floor(r.total * rate);
  const local = Math.floor(income / 10);
  const interestInput = man(interest);
  const interestIgnored = loanCap === 0 && interestInput > 0;

  return (
    <div className="calc">
      <div className="calc__inputs">
        <section className="panel" aria-labelledby="hf-inputs">
          <div className="panel__head">
            <h2 id="hf-inputs" className="panel__title">올해 낸 금액 입력 (만원 단위)</h2>
          </div>
          <div className="field-grid field-grid--2">
            <div className="field">
              <label className="field__label" htmlFor="hf-rent">전세대출 원리금 상환액 (만원)</label>
              <input id="hf-rent" className="input" type="text" inputMode="numeric" autoComplete="off" placeholder="원금과 이자를 합쳐서" value={rent} aria-invalid={rent !== "" && !isInt(rent)} onChange={(e) => setRent(e.target.value)} />
              <p className="field__hint">올해 1~12월에 갚은 원금과 이자를 모두 더해요. 무주택 세대주만 해당해요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="hf-savings">주택청약종합저축 납입액 (만원)</label>
              <input id="hf-savings" className="input" type="text" inputMode="numeric" autoComplete="off" placeholder="연 300만원까지 인정" value={savings} aria-invalid={savings !== "" && !isInt(savings)} onChange={(e) => setSavings(e.target.value)} />
              <p className="field__hint">300만원을 넘게 넣었어도 300만원까지만 계산해요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="hf-eligible">청약저축 공제 요건</label>
              <select id="hf-eligible" className="select" value={eligible} onChange={(e) => setEligible(e.target.value)}>
                <option value="yes">총급여 7,000만원 이하 + 무주택 세대의 세대주(또는 배우자)</option>
                <option value="no">요건을 못 채워요 (청약저축 공제 제외)</option>
              </select>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="hf-bracket">내 소득세율 구간</label>
              <select id="hf-bracket" className="select" value={bracket} onChange={(e) => setBracket(e.target.value)}>
                {BRACKETS.map((b) => (
                  <option key={b.rate} value={String(b.rate)}>{b.label}</option>
                ))}
              </select>
              <p className="field__hint">모르면 15%로 두세요. 공제를 받기 전 과세표준 기준이에요.</p>
            </div>
          </div>
          <div className="field-grid field-grid--2" style={{ marginTop: 16 }}>
            <div className="field">
              <label className="field__label" htmlFor="hf-interest">주택담보대출 이자 상환액 (만원)</label>
              <input id="hf-interest" className="input" type="text" inputMode="numeric" autoComplete="off" placeholder="올해 낸 이자 합계" value={interest} aria-invalid={interest !== "" && !isInt(interest)} onChange={(e) => setInterest(e.target.value)} />
              <p className="field__hint">무주택 또는 1주택, 취득 당시 기준시가 6억원 이하 주택만 해당해요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="hf-loan">주택담보대출 조건</label>
              <select id="hf-loan" className="select" value={loan} onChange={(e) => setLoan(e.target.value)}>
                {LOAN_TYPES.map((l) => (
                  <option key={l.value} value={l.value}>{l.label}</option>
                ))}
              </select>
            </div>
          </div>
        </section>
      </div>
      <aside className="calc__result" aria-labelledby="hf-result">
        <section className="panel panel--result">
          <h2 id="hf-result" className="panel__title">예상 주택자금 소득공제</h2>
          <div aria-live="polite" aria-atomic="true">
            {!allOk ? (
              <p className="result__sub">숫자만 입력해 주세요.</p>
            ) : !hasInput ? (
              <p className="result__sub">금액을 입력하면 공제액과 줄어드는 세금이 나와요.</p>
            ) : (
              <>
                <p className="result__value">{formatWon(income + local)}</p>
                <ul className="result__list">
                  <li>소득공제액 {formatWon(r.total)} × 세율 {Math.round(rate * 100)}% = 소득세 {formatWon(income)} 감소, 지방소득세 {formatWon(local)} 감소</li>
                  <li>전세대출 원리금 {formatWon(r.rentPart)} + 청약저축 {formatWon(r.savingsPart)} = {formatWon(r.rentPart + r.savingsPart)}{r.rentPart + r.savingsPart > SMALL_CAP ? ` → 합산 한도 400만원 적용 ${formatWon(r.small)}` : ""}</li>
                  {loanCap > 0 ? <li>주택담보대출 이자 {formatWon(r.interestPart)} 공제 (이자 {formatWon(interestInput)}, 위 금액과 합쳐 한도 {formatWon(loanCap)})</li> : null}
                  {interestIgnored ? <li>주택담보대출 조건을 고르면 이자 공제를 함께 계산해요</li> : null}
                </ul>
              </>
            )}
          </div>
          <p className="result__note">
            참고용 어림값이에요. 소득공제는 과세표준이 줄어드는 방식이라 구간이 바뀌면 실제 절세액이 달라져요. 주택자금 공제를 신청하면 표준세액공제(연 13만원)는 받을 수 없어요.
          </p>
        </section>
      </aside>
    </div>
  );
}
