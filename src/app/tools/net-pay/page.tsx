import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { NetPayCalculator } from "@/components/tools/NetPayCalculator";
import { SITE } from "@/lib/site";

const path = "/tools/net-pay";
const title = "2026 월급 실수령액 계산기 — 4대보험·소득세 공제 후 통장에 찍힐 금액";
const description =
  "세전 월급과 비과세 식대, 부양가족 수를 넣으면 국민연금·건강보험·장기요양·고용보험과 소득세를 뺀 예상 실수령액을 계산해요. 계산 예시와 근거 링크를 함께 정리했어요.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: "website", url: `${SITE.url}${path}`, title, description, locale: "ko_KR" },
  twitter: { card: "summary", title, description },
};

export default function NetPayPage() {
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
      { "@type": "ListItem", position: 3, name: "월급 실수령액 계산기", item: url },
    ],
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      ["4대보험 요율은 얼마인가요?", "2026년 근로자 부담분은 국민연금 4.75%, 건강보험 3.595%, 장기요양보험은 건강보험료의 13.14%, 고용보험 0.9%예요."],
      ["비과세 식대는 무엇인가요?", "회사가 식사를 따로 주지 않을 때 월 20만 원까지 주는 식대는 세금과 보험료 계산에서 빼 줘요."],
      ["계산기와 실제 급여명세서가 다른 이유는요?", "회사는 국세청 간이세액표로 매달 소득세를 떼고, 연말정산에서 정산해요. 이 계산기는 연 환산 세법 계산이라 조금 달라요."],
    ].map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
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
            <span aria-current="page">월급 실수령액 계산기</span>
          </nav>
          <p className="eyebrow">2026년 · 근로자</p>
          <h1 className="tool-hero__title">{title}</h1>
          <p className="tool-hero__desc">{description}</p>
        </div>
      </section>

      <div className="wrap tool-wrap">
        <NetPayCalculator />
        <AdSlot slot="inArticleTop" label="계산기 아래 광고" />
        <article className="tool-doc prose">
          <h2>월급에서 빠지는 돈은 이렇게 계산해요</h2>
          <ol className="tool-steps">
            <li>비과세 식대(월 20만 원 한도)를 뺀 금액이 보험료와 세금을 매기는 기준이에요.</li>
            <li>국민연금은 4.75%, 건강보험은 3.595%를 곱하고, 장기요양보험은 건강보험료의 13.14%, 고용보험은 0.9%예요. 국민연금은 기준소득월액 상한(2026년 7월부터 6,590,000원, 6월까지는 6,370,000원)이 있어요. 이 계산기는 7월 이후 기준이에요.</li>
            <li>연봉으로 늘려 근로소득공제, 본인·부양가족 기본공제(1인 150만 원), 4대보험료를 빼고 소득세율표를 적용해요. 거기서 근로소득 세액공제를 빼요.</li>
            <li>나온 연 소득세를 12로 나누고, 지방소득세는 소득세의 10%를 더해요.</li>
          </ol>
          <h2>계산 예시로 결과를 확인해 봐요</h2>
          <p>비과세 식대 20만 원, 부양가족 본인 1명 기준으로 이 계산기가 낸 값이에요.</p>
          <table>
            <thead>
              <tr><th>세전 월급</th><th>4대보험</th><th>소득세+지방세</th><th>실수령액</th></tr>
            </thead>
            <tbody>
              <tr><td>2,500,000원</td><td>223,490원</td><td>34,810원</td><td>2,241,700원</td></tr>
              <tr><td>3,000,000원</td><td>272,070원</td><td>72,090원</td><td>2,655,840원</td></tr>
              <tr><td>3,500,000원</td><td>320,650원</td><td>138,610원</td><td>3,040,740원</td></tr>
              <tr><td>4,000,000원</td><td>369,260원</td><td>204,020원</td><td>3,426,720원</td></tr>
              <tr><td>5,000,000원</td><td>466,430원</td><td>344,750원</td><td>4,188,820원</td></tr>
              <tr><td>6,000,000원</td><td>563,590원</td><td>485,460원</td><td>4,950,950원</td></tr>
            </tbody>
          </table>
          <p>
            월급 300만 원에 부양가족이 본인 포함 3명이면 소득세가 줄어서 실수령액이 2,683,730원으로 올라가요. 부양가족 공제가 이렇게 차이를 만들어요.
          </p>
          <h2>계산기를 쓸 때 알아 둘 점</h2>
          <ul>
            <li>회사는 국세청 간이세액표로 매달 소득세를 떼요. 이 계산기와 몇천 원~몇만 원 차이가 날 수 있어요.</li>
            <li>자녀 세액공제, 연금저축, 카드 공제 등은 연말정산에서 반영되니 여기에는 넣지 않았어요.</li>
            <li>국민연금 기준소득월액 상한·하한은 매년 7월에 바뀌어요. 요율은 해마다 달라질 수 있어요.</li>
            <li>상여금, 연장근로수당이 있는 달은 따로 계산해야 해요.</li>
          </ul>
          <p>사업주 몫까지 포함한 보험료와 7월 전후 상한 비교는 <Link href="/tools/social-insurance">4대보험 계산기</Link>에서 볼 수 있어요.</p>
          <p>중소기업에 다니는 청년·60세 이상·장애인이라면 <Link href="/tools/sme-employee-tax-reduction">중소기업 취업자 소득세 감면 계산기</Link>로 세금을 90%·70%까지 줄일 수 있는지 확인해 보세요.</p>
          <p>월급이 아니라 프리랜서로 3.3%를 떼고 받는다면 <Link href="/tools/freelancer-3-3">프리랜서 3.3% 계산기</Link>로 세전·실수령액을 계산해 보세요.</p>
          <p>총급여액에서 근로소득공제가 얼마나 빠지는지는 <Link href="/tools/earned-income-deduction">근로소득공제 계산기</Link>에서 구간별로 확인해 보세요.</p>
          <h2>자주 묻는 질문</h2>
          <h3>4대보험 요율은 얼마인가요?</h3>
          <p>2026년 근로자 부담분은 국민연금 4.75%, 건강보험 3.595%, 장기요양보험은 건강보험료의 13.14%, 고용보험 0.9%예요.</p>
          <h3>비과세 식대는 무엇인가요?</h3>
          <p>회사가 식사를 따로 주지 않을 때 월 20만 원까지 주는 식대는 세금과 보험료 계산에서 빼 줘요.</p>
          <h3>계산기와 실제 급여명세서가 다른 이유는요?</h3>
          <p>회사는 국세청 간이세액표로 매달 소득세를 떼고, 연말정산에서 정산해요. 이 계산기는 연 환산 세법 계산이라 조금 달라요.</p>
          <h2>근거 자료</h2>
          <ul>
            <li><a href="https://www.nhis.or.kr" target="_blank" rel="noopener noreferrer">국민건강보험공단</a> — 건강보험·장기요양 보험료율</li>
            <li><a href="https://www.nps.or.kr" target="_blank" rel="noopener noreferrer">국민연금공단</a> — 연금보험료율·기준소득월액</li>
            <li><a href="https://www.law.go.kr/법령/소득세법/제55조" target="_blank" rel="noopener noreferrer">소득세법 제55조</a> — 종합소득세율</li>
            <li><a href="https://www.law.go.kr/법령/소득세법/제47조" target="_blank" rel="noopener noreferrer">소득세법 제47조</a> — 근로소득공제</li>
            <li><a href="https://www.law.go.kr/법령/소득세법/제59조" target="_blank" rel="noopener noreferrer">소득세법 제59조</a> — 근로소득 세액공제</li>
            <li><Link href="/tools/unemployment-benefit">실업급여 계산기</Link> · <Link href="/tools/card-deduction">카드 공제 계산기</Link></li>
          </ul>
        </article>
      </div>
      <JsonLd data={[breadcrumbLd, appLd, faqLd]} />
    </>
  );
}