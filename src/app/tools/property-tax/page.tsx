import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { PropertyTaxCalculator } from "@/components/tools/PropertyTaxCalculator";
import { SITE } from "@/lib/site";

const path = "/tools/property-tax";
const title = "2026 주택 재산세 계산기 — 공시가격별 재산세·도시지역분·지방교육세, 1세대 1주택 특례 반영";
const description =
  "공시가격만 넣으면 공정시장가액비율, 과세표준, 재산세, 도시지역분, 지방교육세와 7월·9월 납부액을 단계별로 계산해 줘요. 1세대 1주택 특례세율과 2026년 공정시장가액비율 43~45%, 계산 예시 9건을 담았어요.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: "website", url: `${SITE.url}${path}`, title, description, locale: "ko_KR" },
  twitter: { card: "summary", title, description },
};

export default function PropertyTaxToolPage() {
  const url = `${SITE.url}${path}`;
  const appLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: title,
    description,
    url,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Web",
    inLanguage: "ko-KR",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "KRW" },
    publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "홈", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "계산기", item: `${SITE.url}/tools` },
      { "@type": "ListItem", position: 3, name: "주택 재산세 계산기", item: url },
    ],
  };
  return (
    <>
      <section className="tool-hero">
        <div className="wrap">
          <nav className="crumbs" aria-label="현재 위치">
            <Link href="/">홈</Link>
            <span className="crumbs__sep" aria-hidden="true">/</span>
            <Link href="/tools">계산기</Link>
            <span className="crumbs__sep" aria-hidden="true">/</span>
            <span aria-current="page">주택 재산세 계산기</span>
          </nav>
          <p className="eyebrow">2026년 부동산 · 보유세 도구</p>
          <h1 className="tool-hero__title">{title}</h1>
          <p className="tool-hero__desc">{description}</p>
        </div>
      </section>

      <div className="wrap tool-wrap">
        <PropertyTaxCalculator />
        <AdSlot slot="inArticleTop" label="계산기 아래 광고" />
        <article className="tool-doc prose">
          <h2>주택 재산세는 이렇게 계산해요</h2>
          <p>
            재산세는 집값 그대로가 아니라 &quot;공시가격의 일부&quot;에 세율을 곱해서 정해져요. 매년 6월 1일에 집을 가진 사람이 그해 세금을 내요.
          </p>
          <ol className="tool-steps">
            <li>공시가격(시가표준액)에 공정시장가액비율을 곱해 과세표준을 구해요.</li>
            <li>과세표준에 누진 세율을 적용해 재산세를 구해요. 1세대 1주택이고 공시가격이 9억원 이하이면 더 낮은 특례세율이에요.</li>
            <li>도시지역에 있는 주택이면 과세표준의 0.14%가 도시지역분으로 더해져요.</li>
            <li>재산세액(도시지역분 제외)의 20%가 지방교육세로 따로 붙어요.</li>
            <li>합계를 7월과 9월에 절반씩 나눠 내요.</li>
          </ol>
          <h2>공정시장가액비율</h2>
          <table>
            <thead>
              <tr><th>구분</th><th>공정시장가액비율</th></tr>
            </thead>
            <tbody>
              <tr><td>일반 주택 (다주택 등)</td><td>공시가격의 60%</td></tr>
              <tr><td>1세대 1주택, 공시가격 3억원 이하</td><td>43%</td></tr>
              <tr><td>1세대 1주택, 3억원 초과 6억원 이하</td><td>44%</td></tr>
              <tr><td>1세대 1주택, 6억원 초과</td><td>45% (9억원 초과도 포함)</td></tr>
            </tbody>
          </table>
          <p>
            1세대 1주택 비율(43~45%)은 시행령 제109조에 &quot;2026년도에 납세의무가 성립하는 재산세&quot;를 계산할 때 쓴다고 적혀 있어요. 2027년분은 이 특례가 이어지는지 새 시행령을 확인해야 해요.
          </p>
          <h2>주택 재산세 세율표</h2>
          <table>
            <thead>
              <tr><th>과세표준</th><th>표준세율</th><th>1세대 1주택 특례세율</th></tr>
            </thead>
            <tbody>
              <tr><td>6천만원 이하</td><td>0.1%</td><td>0.05%</td></tr>
              <tr><td>6천만원 초과 1억 5천만원 이하</td><td>6만원 + 6천만원 초과분의 0.15%</td><td>3만원 + 6천만원 초과분의 0.1%</td></tr>
              <tr><td>1억 5천만원 초과 3억원 이하</td><td>19만 5천원 + 1억 5천만원 초과분의 0.25%</td><td>12만원 + 1억 5천만원 초과분의 0.2%</td></tr>
              <tr><td>3억원 초과</td><td>57만원 + 3억원 초과분의 0.4%</td><td>42만원 + 3억원 초과분의 0.35%</td></tr>
            </tbody>
          </table>
          <p>
            특례세율은 시가표준액 9억원 이하인 1세대 1주택에만 적용돼요. 공시가격이 9억원을 넘으면 1세대 1주택이어도 표준세율을 써요. 지방자치단체는 조례로 표준세율을 50% 범위에서 가감할 수 있어요.
          </p>
          <h2>계산 예시 9건</h2>
          <table>
            <thead>
              <tr><th>공시가격</th><th>구분</th><th>과세표준</th><th>재산세</th><th>도시지역분</th><th>지방교육세</th><th>합계</th></tr>
            </thead>
            <tbody>
              <tr><td>1억원</td><td>1세대 1주택</td><td>4,300만원</td><td>21,500원</td><td>60,200원</td><td>4,300원</td><td>86,000원</td></tr>
              <tr><td>2억원</td><td>1세대 1주택</td><td>8,600만원</td><td>56,000원</td><td>120,400원</td><td>11,200원</td><td>187,600원</td></tr>
              <tr><td>3억원</td><td>1세대 1주택</td><td>1억 2,900만원</td><td>99,000원</td><td>180,600원</td><td>19,800원</td><td>299,400원</td></tr>
              <tr><td>5억원</td><td>1세대 1주택</td><td>2억 2,000만원</td><td>260,000원</td><td>308,000원</td><td>52,000원</td><td>620,000원</td></tr>
              <tr><td>9억원</td><td>1세대 1주택</td><td>4억 500만원</td><td>787,500원</td><td>567,000원</td><td>157,500원</td><td>1,512,000원</td></tr>
              <tr><td>12억원</td><td>1세대 1주택 (9억 초과)</td><td>5억 4,000만원</td><td>1,530,000원</td><td>756,000원</td><td>306,000원</td><td>2,592,000원</td></tr>
              <tr><td>3억원</td><td>다주택 등</td><td>1억 8,000만원</td><td>270,000원</td><td>252,000원</td><td>54,000원</td><td>576,000원</td></tr>
              <tr><td>5억원</td><td>다주택 등</td><td>3억원</td><td>570,000원</td><td>420,000원</td><td>114,000원</td><td>1,104,000원</td></tr>
              <tr><td>12억원</td><td>다주택 등</td><td>7억 2,000만원</td><td>2,250,000원</td><td>1,008,000원</td><td>450,000원</td><td>3,708,000원</td></tr>
            </tbody>
          </table>
          <p>
            표는 도시지역분을 포함하고 세부담상한과 감면은 뺀 값이에요. 같은 공시가격 3억원 집이라도 1세대 1주택이면 약 29만 9천원, 아니면 약 57만 6천원이라서 두 배 가까이 차이가 나요. 1세대 1주택 해당 여부는 6월 1일 기준 주민등록 세대와 주택 수로 판단해서, 이사나 매매 시기를 따질 때 가장 먼저 확인할 부분이에요.
          </p>
          <h2>납부 시기</h2>
          <ul>
            <li>주택은 해당 연도 세액의 2분의 1을 7월 16일~7월 31일, 나머지 2분의 1을 9월 16일~9월 30일에 내요.</li>
            <li>세액이 20만원 이하이면 조례에 따라 7월에 한꺼번에 낼 수도 있어요(지방세법 제115조).</li>
            <li>과세기준일은 6월 1일이라서, 5월 말에 집을 팔면 판 사람이 아니라 산 사람이 그해 재산세를 내요.</li>
          </ul>
          <h2>계산기를 쓸 때 알아 둘 점</h2>
          <ul>
            <li>공시가격은 시세가 아니라 국토교통부 부동산공시가격 알리미에서 보는 개별·공동주택 공시가격이에요.</li>
            <li>세부담상한이 있어서 실제 고지서는 이 계산기보다 낮을 수 있어요. 직전 연도 세액의 105%(공시가격 3억원 이하), 110%(6억원 이하), 130%(6억원 초과)까지만 늘어나요. 직전 연도 세액을 알면 비교해 보세요.</li>
            <li>도시지역분은 도시지역 중 지자체가 고시한 곳에만 붙어요. 해당하지 않으면 계산기에서 &quot;포함하지 않아요&quot;를 골라요.</li>
            <li>토지, 상가·사무실 같은 건축물은 이 계산기에 넣지 않았어요. 공시가격 합계가 9억원(1세대 1주택자 12억원)을 넘으면 <Link href="/tools/comprehensive-property-tax">종합부동산세 계산기</Link>로 따로 계산해요.</li>
            <li>집을 살 때 내는 세금은 <Link href="/tools/acquisition-tax">취득세 계산기</Link>, 팔 때 내는 세금은 <Link href="/tools/capital-gains-tax">양도소득세 계산기</Link>, 가족에게 받을 때는 <Link href="/tools/gift-tax">증여세 계산기</Link>로 따로 확인해요.</li>
            <li>임대 수입이 있으면 재산세와 별개로 <Link href="/tools/income-tax">종합소득세 계산기</Link>로 소득세를 따져 보세요.</li>
          </ul>
          <h2>자주 묻는 질문</h2>
          <h3>재산세는 누가 내나요?</h3>
          <p>매년 6월 1일 현재 집을 사실상 소유하고 있는 사람이 내요. 세입자가 아니라 집주인이에요.</p>
          <h3>1세대 1주택 특례세율은 자동으로 적용되나요?</h3>
          <p>대상이면 지방자치단체가 확인해서 적용해요. 세대별 주민등록표에 함께 있는 가족이 집을 1채만 갖고 있고 시가표준액이 9억원 이하여야 해요. 일부 예외 주택은 시행령 제110조의2에 따로 정해져 있어요.</p>
          <h3>재산세가 올해 갑자기 오른 이유는 뭔가요?</h3>
          <p>공시가격이 오르거나, 1세대 1주택 특례에서 빠졌거나(9억원 초과, 주택 수 변경), 세부담상한에 걸려 매년 조금씩 오르고 있을 수 있어요.</p>
          <h3>지방교육세는 왜 따로 붙나요?</h3>
          <p>지방교육재정을 마련하려고 재산세액의 20%를 별도로 걷어요. 도시지역분 세액에는 붙지 않아요.</p>
          <h2>근거 자료</h2>
          <ul>
            <li><a href="https://www.law.go.kr/법령/지방세법/제110조" target="_blank" rel="noopener noreferrer">지방세법 제110조(과세표준)</a> — 공시가격에 공정시장가액비율을 곱함</li>
            <li><a href="https://www.law.go.kr/법령/지방세법/제111조" target="_blank" rel="noopener noreferrer">지방세법 제111조(세율)</a>와 <a href="https://www.law.go.kr/법령/지방세법/제111조의2" target="_blank" rel="noopener noreferrer">제111조의2(1세대 1주택 특례)</a></li>
            <li><a href="https://www.law.go.kr/법령/지방세법/제112조" target="_blank" rel="noopener noreferrer">지방세법 제112조(재산세 도시지역분)</a> — 과세표준의 0.14%</li>
            <li><a href="https://www.law.go.kr/법령/지방세법/제115조" target="_blank" rel="noopener noreferrer">지방세법 제115조(납기)</a></li>
            <li><a href="https://www.law.go.kr/법령/지방세법시행령/제109조" target="_blank" rel="noopener noreferrer">지방세법 시행령 제109조(공정시장가액비율)</a></li>
            <li><a href="https://www.wetax.go.kr" target="_blank" rel="noopener noreferrer">위택스 지방세 안내</a></li>
          </ul>
        </article>
      </div>
      <JsonLd data={[breadcrumbLd, appLd]} />
    </>
  );
}
