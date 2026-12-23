"use client";

import { useState } from "react";

const won = new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 0 });
const formatWon = (value: number) => `${won.format(Math.round(value))}원`;

export const BASIC_PER_PERSON = 1_500_000;
export const SENIOR_EXTRA = 1_000_000;
export const DISABLED_EXTRA = 2_000_000;
export const WOMAN_EXTRA = 500_000;
export const SINGLE_PARENT_EXTRA = 1_000_000;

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

export const BIRTH_OPTIONS = [
  { value: "none", label: "해당 없음", amount: 0 },
  { value: "first", label: "올해 첫째를 출산·입양 신고 (30만원)", amount: 300_000 },
  { value: "second", label: "올해 둘째를 출산·입양 신고 (50만원)", amount: 500_000 },
  { value: "third", label: "올해 셋째 이상을 출산·입양 신고 (70만원)", amount: 700_000 },
] as const;

export function childCredit(children: number) {
  if (children <= 0) return 0;
  if (children === 1) return 250_000;
  if (children === 2) return 550_000;
  return 550_000 + (children - 2) * 400_000;
}

export function dependentResult(opts: {
  spouse: boolean;
  others: number;
  seniors: number;
  disabled: number;
  extra: "none" | "woman" | "single";
  children: number;
  birth: number;
  rate: number;
}) {
  const people = 1 + (opts.spouse ? 1 : 0) + opts.others;
  const basic = people * BASIC_PER_PERSON;
  const senior = Math.min(opts.seniors, people) * SENIOR_EXTRA;
  const disabled = Math.min(opts.disabled, people) * DISABLED_EXTRA;
  const extra = opts.extra === "woman" ? WOMAN_EXTRA : opts.extra === "single" ? SINGLE_PARENT_EXTRA : 0;
  const deduction = basic + senior + disabled + extra;
  const incomeTaxCut = Math.floor(deduction * opts.rate);
  const credit = childCredit(opts.children) + opts.birth;
  const total = incomeTaxCut + credit;
  const local = Math.floor(total / 10);
  return { people, basic, senior, disabled, extra, deduction, incomeTaxCut, credit, total, local };
}

const count = (n: number) => Array.from({ length: n + 1 }, (_, i) => i);

export function DependentDeductionCalculator() {
  const [spouse, setSpouse] = useState("no");
  const [others, setOthers] = useState("0");
  const [seniors, setSeniors] = useState("0");
  const [disabled, setDisabled] = useState("0");
  const [extra, setExtra] = useState("none");
  const [children, setChildren] = useState("0");
  const [birth, setBirth] = useState("none");
  const [bracket, setBracket] = useState("0.15");

  const birthAmount = BIRTH_OPTIONS.find((b) => b.value === birth)?.amount ?? 0;
  const r = dependentResult({
    spouse: spouse === "yes",
    others: Number(others),
    seniors: Number(seniors),
    disabled: Number(disabled),
    extra: extra as "none" | "woman" | "single",
    children: Number(children),
    birth: birthAmount,
    rate: Number(bracket),
  });
  const rate = Number(bracket);
  const warn = Number(seniors) > r.people || Number(disabled) > r.people || Number(children) > Number(others);

  return (
    <div className="calc">
      <div className="calc__inputs">
        <section className="panel" aria-labelledby="dd-inputs">
          <div className="panel__head">
            <h2 id="dd-inputs" className="panel__title">가족 구성 입력</h2>
          </div>
          <p className="field__hint" style={{ marginBottom: 12 }}>
            본인은 자동으로 포함돼요. 소득 요건(연 소득금액 100만원 이하, 근로소득만 있으면 총급여 500만원 이하)과 나이 요건을 채운 가족만 세어 주세요.
          </p>
          <div className="field-grid field-grid--2">
            <div className="field">
              <label className="field__label" htmlFor="dd-spouse">배우자 기본공제</label>
              <select id="dd-spouse" className="select" value={spouse} onChange={(e) => setSpouse(e.target.value)}>
                <option value="no">받지 않아요 / 배우자 없음</option>
                <option value="yes">받아요 (소득 요건 충족)</option>
              </select>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="dd-others">그 밖의 기본공제 부양가족 수 (명)</label>
              <select id="dd-others" className="select" value={others} onChange={(e) => setOthers(e.target.value)}>
                {count(10).map((n) => (
                  <option key={n} value={n}>{n}명</option>
                ))}
              </select>
              <p className="field__hint">자녀, 부모님, 형제자매 등 기본공제 대상을 모두 합해요. 배우자와 본인은 빼요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="dd-seniors">70세 이상 경로우대자 수 (명)</label>
              <select id="dd-seniors" className="select" value={seniors} onChange={(e) => setSeniors(e.target.value)}>
                {count(6).map((n) => (
                  <option key={n} value={n}>{n}명</option>
                ))}
              </select>
              <p className="field__hint">본인 포함, 12월 31일 기준 70세 이상(1956년 12월 31일 이전 출생)이에요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="dd-disabled">장애인 수 (명)</label>
              <select id="dd-disabled" className="select" value={disabled} onChange={(e) => setDisabled(e.target.value)}>
                {count(6).map((n) => (
                  <option key={n} value={n}>{n}명</option>
                ))}
              </select>
              <p className="field__hint">기본공제 대상자 중 시행령에서 정한 장애인이에요. 증명서가 필요해요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="dd-extra">부녀자 · 한부모 공제</label>
              <select id="dd-extra" className="select" value={extra} onChange={(e) => setExtra(e.target.value)}>
                <option value="none">해당 없음</option>
                <option value="woman">부녀자 공제 (50만원)</option>
                <option value="single">한부모 공제 (100만원)</option>
              </select>
              <p className="field__hint">둘 다 해당하면 한부모 공제만 받아요. 부녀자 공제는 종합소득금액 3천만원 이하만 해당해요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="dd-bracket">내 소득세율 구간</label>
              <select id="dd-bracket" className="select" value={bracket} onChange={(e) => setBracket(e.target.value)}>
                {BRACKETS.map((b) => (
                  <option key={b.rate} value={String(b.rate)}>{b.label}</option>
                ))}
              </select>
              <p className="field__hint">모르면 15%로 두세요. 공제를 받기 전 과세표준 기준이에요.</p>
            </div>
          </div>
          <h3 className="panel__title" style={{ marginTop: 20 }}>자녀세액공제</h3>
          <div className="field-grid field-grid--2" style={{ marginTop: 8 }}>
            <div className="field">
              <label className="field__label" htmlFor="dd-children">자녀세액공제 대상 자녀 수 (명)</label>
              <select id="dd-children" className="select" value={children} onChange={(e) => setChildren(e.target.value)}>
                {count(8).map((n) => (
                  <option key={n} value={n}>{n}명</option>
                ))}
              </select>
              <p className="field__hint">기본공제를 받는 자녀 중 9세 이상(국세청 2026년 귀속 안내)만 세요. 위 부양가족 수에도 포함해야 해요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="dd-birth">출산·입양 세액공제</label>
              <select id="dd-birth" className="select" value={birth} onChange={(e) => setBirth(e.target.value)}>
                {BIRTH_OPTIONS.map((b) => (
                  <option key={b.value} value={b.value}>{b.label}</option>
                ))}
              </select>
              <p className="field__hint">올해 출산·입양 신고한 자녀의 순서로 골라요. 아이 나이와 상관없이 따로 받아요.</p>
            </div>
          </div>
        </section>
      </div>
      <aside className="calc__result" aria-labelledby="dd-result">
        <section className="panel panel--result">
          <h2 id="dd-result" className="panel__title">예상 인적공제·자녀세액공제 효과</h2>
          <div aria-live="polite" aria-atomic="true">
            <p className="result__value">{formatWon(r.total + r.local)}</p>
            <ul className="result__list">
              <li>인적공제 합계 {formatWon(r.deduction)} × 세율 {Math.round(rate * 100)}% = 소득세 {formatWon(r.incomeTaxCut)} 감소</li>
              <li>기본공제 {r.people}명 × 150만원 = {formatWon(r.basic)}</li>
              {r.senior > 0 ? <li>경로우대 추가공제 {formatWon(r.senior)}</li> : null}
              {r.disabled > 0 ? <li>장애인 추가공제 {formatWon(r.disabled)}</li> : null}
              {r.extra > 0 ? <li>{extra === "single" ? "한부모" : "부녀자"} 추가공제 {formatWon(r.extra)}</li> : null}
              <li>자녀세액공제 {formatWon(childCredit(Number(children)))} + 출산·입양 세액공제 {formatWon(birthAmount)} = 소득세 {formatWon(r.credit)} 감소</li>
              <li>소득세 합계 {formatWon(r.total)} 감소, 지방소득세 {formatWon(r.local)} 감소</li>
            </ul>
            {warn ? <p className="result__sub">입력한 인원 수가 맞는지 확인해 주세요. 경로우대·장애인 수는 기본공제 인원 이하, 자녀 수는 부양가족 수 이하여야 해요.</p> : null}
          </div>
          <p className="result__note">
            참고용 어림값이에요. 소득공제는 과세표준이 줄어드는 방식이라 구간이 바뀌면 실제 절세액이 달라지고, 인적공제 합계가 본인의 종합소득금액보다 크면 넘는 부분은 공제되지 않아요. 한부모·부녀자 요건은 직접 확인해 주세요.
          </p>
        </section>
      </aside>
    </div>
  );
}
