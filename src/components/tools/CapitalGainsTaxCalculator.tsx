"use client";

import { useState } from "react";
import { capitalGainTax, type GainAsset } from "@/lib/capitalgain";

const won = new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 0 });
const formatWon = (value: number) => `${won.format(Math.round(value))}원`;
const digits = (text: string) => text.replace(/,/g, "").trim();
const isInt = (text: string) => text.trim() === "" || /^\d{1,13}$/.test(digits(text));
const toNum = (text: string) => (text.trim() === "" || !isInt(text) ? 0 : Number(digits(text)));

function parse(text: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return null;
  const d = new Date(`${text}T00:00:00Z`);
  return Number.isNaN(d.getTime()) ? null : d;
}
/** 취득일~양도일 만 연수(내림). 하루 차이로 세율이 달라질 수 있어 경계일은 세무서 확인이 필요해요. */
function fullYears(a: Date, b: Date) {
  let y = b.getUTCFullYear() - a.getUTCFullYear();
  const m = b.getUTCMonth() - a.getUTCMonth();
  if (m < 0 || (m === 0 && b.getUTCDate() < a.getUTCDate())) y -= 1;
  return Math.max(y, 0);
}

export function CapitalGainsTaxCalculator() {
  const [sale, setSale] = useState("");
  const [cost, setCost] = useState("");
  const [expense, setExpense] = useState("");
  const [buyText, setBuyText] = useState("");
  const [sellText, setSellText] = useState("");
  const [asset, setAsset] = useState<GainAsset>("house");
  const [oneHouse, setOneHouse] = useState("no");
  const [resText, setResText] = useState("");

  const a = parse(buyText);
  const b = parse(sellText);
  const bad = !isInt(sale) || !isInt(cost) || !isInt(expense) || !isInt(resText);
  const datesBad = buyText.trim() !== "" && sellText.trim() !== "" && (!a || !b || b < a);
  const ready = toNum(sale) > 0 && !!a && !!b && !datesBad && !bad;
  const holdYears = ready && a && b ? fullYears(a, b) : 0;
  const r = ready
    ? capitalGainTax({
        sale: toNum(sale),
        cost: toNum(cost),
        expense: toNum(expense),
        holdYears,
        resYears: toNum(resText),
        asset,
        oneHouse: asset === "house" && oneHouse === "yes",
      })
    : null;

  return (
    <div className="calc">
      <div className="calc__inputs">
        <section className="panel" aria-labelledby="cg-inputs">
          <div className="panel__head">
            <h2 id="cg-inputs" className="panel__title">양도 내용 입력</h2>
          </div>
          <div className="field-grid field-grid--2">
            <div className="field">
              <label className="field__label" htmlFor="cg-sale">양도가액 (원)</label>
              <input id="cg-sale" className="input" type="text" inputMode="numeric" autoComplete="off" placeholder="예: 500000000" value={sale} aria-invalid={!isInt(sale)} onChange={(e) => setSale(e.target.value)} />
              <p className="field__hint">판 가격(실제 거래가)이에요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="cg-cost">취득가액 (원)</label>
              <input id="cg-cost" className="input" type="text" inputMode="numeric" autoComplete="off" placeholder="예: 300000000" value={cost} aria-invalid={!isInt(cost)} onChange={(e) => setCost(e.target.value)} />
              <p className="field__hint">살 때 낸 실제 가격이에요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="cg-exp">기타 필요경비 (원)</label>
              <input id="cg-exp" className="input" type="text" inputMode="numeric" autoComplete="off" placeholder="예: 5000000" value={expense} aria-invalid={!isInt(expense)} onChange={(e) => setExpense(e.target.value)} />
              <p className="field__hint">중개수수료, 취득세, 증빙 있는 수리비 같은 비용의 합계예요.</p>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="cg-asset">자산 종류</label>
              <select id="cg-asset" className="select" value={asset} onChange={(e) => setAsset(e.target.value as GainAsset)}>
                <option value="house">주택(딸린 토지 포함)</option>
                <option value="other">주택 외 토지·건물</option>
              </select>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="cg-buy">취득일</label>
              <input id="cg-buy" className="input" type="date" value={buyText} onChange={(e) => setBuyText(e.target.value)} />
            </div>
            <div className="field">
              <label className="field__label" htmlFor="cg-sell">양도일</label>
              <input id="cg-sell" className="input" type="date" value={sellText} onChange={(e) => setSellText(e.target.value)} />
            </div>
            {asset === "house" ? (
              <>
                <div className="field">
                  <label className="field__label" htmlFor="cg-one">1세대 1주택 비과세 요건을 채웠나요?</label>
                  <select id="cg-one" className="select" value={oneHouse} onChange={(e) => setOneHouse(e.target.value)}>
                    <option value="no">아니요 / 잘 모르겠어요</option>
                    <option value="yes">네, 1세대 1주택 비과세 요건 충족</option>
                  </select>
                  <p className="field__hint">보유·거주 요건은 직접 확인해야 해요. 12억원까지는 세금이 0원, 넘으면 초과분만 과세돼요.</p>
                </div>
                <div className="field">
                  <label className="field__label" htmlFor="cg-res">거주기간 (만 년)</label>
                  <input id="cg-res" className="input" type="text" inputMode="numeric" autoComplete="off" placeholder="예: 5" value={resText} aria-invalid={!isInt(resText)} onChange={(e) => setResText(e.target.value)} />
                  <p className="field__hint">1세대 1주택 장기보유특별공제(최대 80%)를 구할 때만 쓰여요.</p>
                </div>
              </>
            ) : null}
          </div>
          {bad ? <p className="result__sub">숫자만 입력해 주세요. 소수점이나 글자는 계산하지 않아요.</p> : null}
          {datesBad ? <p className="result__sub">취득일과 양도일을 다시 확인해 주세요. 양도일이 취득일보다 빠를 수 없어요.</p> : null}
        </section>
      </div>
      <aside className="calc__result" aria-labelledby="cg-result">
        <section className="panel panel--result">
          <h2 id="cg-result" className="panel__title">예상 양도소득세</h2>
          <div aria-live="polite" aria-atomic="true">
            <p className="result__value">{r ? formatWon(r.tax + r.local) : "0원"}</p>
            {r ? (
              <ul className="result__list">
                <li>보유기간 {holdYears}년 (만 연수)</li>
                <li>양도차익 {formatWon(r.gain)}</li>
                {r.exempt ? <li>1세대 1주택 12억원 이하라서 비과세예요</li> : null}
                {r.high ? <li>12억원 초과분에 해당하는 과세 양도차익 {formatWon(r.taxableGain)}</li> : null}
                <li>장기보유특별공제 {formatWon(r.ltsd)} ({Math.round(r.ltsdRate * 100)}%)</li>
                <li>양도소득금액 {formatWon(r.income)}</li>
                <li>기본공제 {formatWon(r.basic)}</li>
                <li>과세표준 {formatWon(r.base)} (세율 {Math.round(r.rate * 100)}%)</li>
                <li>양도소득세 {formatWon(r.tax)} + 지방소득세 {formatWon(r.local)}</li>
              </ul>
            ) : (
              <p className="result__sub">가격과 취득일·양도일을 넣으면 단계별로 보여 줘요.</p>
            )}
          </div>
          <p className="result__note">
            참고용 어림값이에요. 다주택 중과, 비사업용 토지, 조합원입주권·분양권, 감면 특례, 올해 먼저 판 자산이 있는 경우는 반영하지 않았어요. 신고 전에는 홈택스나 세무서에서 확인해 주세요.
          </p>
        </section>
      </aside>
    </div>
  );
}
