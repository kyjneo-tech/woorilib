import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { FreelanceCalculator } from "@/components/tools/FreelanceCalculator";
import { SITE } from "@/lib/site";

const path = "/tools/freelancer-3-3";
const title = "프리랜서 3.3% 계산기 2026, 세전·실수령액 계산과 5월 환급 흐름";
const description =
  "프리랜서 3.3% 떼면 실수령액이 얼마인지, 받고 싶은 금액이면 세전이 얼마인지 바로 계산해요. 소득세 3%와 지방소득세 0.3%를 나눠 보여 주고, 5월 종합소득세 정산 흐름도 정리했어요.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: "website", url: `${SITE.url}${path}`, title, description, locale: "ko_KR" },
  twitter: { card: "summary", title, description },
};

const FAQ_ITEMS = [
  ["3.3%는 무슨 세금인가요?", "사업소득을 지급하는 쪽이 미리 떼어 국가에 내는 원천징수예요. 소득세 3%와 그 10%인 지방소득세 0.3%를 합친 금액이에요."],
  ["3.3%를 떼면 세금이 끝난 건가요?", "아니에요. 미리 낸 세금이라서 다음 해 5월 종합소득세 신고에서 실제 세금과 비교해 정산해요. 이미 낸 금액이 더 많으면 환급, 적으면 추가 납부예요."],
  ["받고 싶은 실수령액에서 세전 금액은 어떻게 구하나요?", "실수령액 ÷ 0.967로 어림하면 돼요. 이 계산기의 역산 모드는 원 단위 절사까지 반영해 정확히 맞아떨어지는 금액을 찾아줘요."],
];

export default function FreelancerPage() {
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
      { "@type": "ListItem", position: 3, name: "프리랜서 3.3% 계산기", item: url },
    ],
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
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
            <span aria-current="page">프리랜서 3.3% 계산기</span>
          </nav>
          <p className="eyebrow">2026년 · 프리랜서</p>
          <h1 className="tool-hero__title">{title}</h1>
          <p className="tool-hero__desc">{description}</p>
        </div>
      </section>

      <div className="wrap tool-wrap">
        <FreelanceCalculator />
        <AdSlot slot="inArticleTop" label="계산기 아래 광고" />
        <article className="tool-doc prose">
          <p>
            <strong>한 줄 답:</strong> 세전 100만 원이면 소득세 30,000원과 지방소득세 3,000원을 떼고 967,000원이 입금돼요. 이 3.3%는 미리 낸 세금이라 5월 종합소득세 신고에서 다시 정산해요.
          </p>
          <h2>상황별로 먼저 확인할 것</h2>
          <table>
            <thead>
              <tr><th>내 상황</th><th>먼저 볼 것</th></tr>
            </thead>
            <tbody>
              <tr><td>세전 금액을 알고 실수령액이 궁금해요</td><td>위 계산기의 세전 모드</td></tr>
              <tr><td>통장에 받고 싶은 금액이 정해져 있어요</td><td>위 계산기의 역산 모드</td></tr>
              <tr><td>5월에 환급이 될지 궁금해요</td><td><Link href="/tools/income-tax">종합소득세 계산기</Link></td></tr>
              <tr><td>직장 월급도 함께 받고 있어요</td><td><Link href="/tools/net-pay">월급 실수령액 계산기</Link></td></tr>
            </tbody>
          </table>
          <h2>3.3%는 이렇게 계산해요</h2>
          <ol className="tool-steps">
            <li>세전 금액의 3%가 소득세예요. 원 단위 미만은 버려요.</li>
            <li>지방소득세는 소득세의 10%예요. 세전 금액의 0.3%인 셈이고 10원 미만은 버려요.</li>
            <li>실수령액 = 세전 금액 − 소득세 − 지방소득세예요. 지급받는 쪽 통장에는 이 금액이 들어와요.</li>
          </ol>
          <h2>계산 예시로 결과를 확인해 봐요</h2>
          <table>
            <thead>
              <tr><th>세전 금액</th><th>소득세 3%</th><th>지방소득세 0.3%</th><th>실수령액</th></tr>
            </thead>
            <tbody>
              <tr><td>1,000,000원</td><td>30,000원</td><td>3,000원</td><td>967,000원</td></tr>
              <tr><td>3,000,000원</td><td>90,000원</td><td>9,000원</td><td>2,901,000원</td></tr>
              <tr><td>5,000,000원</td><td>150,000원</td><td>15,000원</td><td>4,835,000원</td></tr>
              <tr><td>10,000,000원</td><td>300,000원</td><td>30,000원</td><td>9,670,000원</td></tr>
            </tbody>
          </table>
          <p>
            예를 들어 한 달에 300만 원씩 1년간 받으면 원천징수로 미리 낸 세금은 99,000원 × 12 = 1,188,000원이에요.
            실제 세금이 이보다 적으면 5월 종합소득세 신고 때 차액을 돌려받아요.
          </p>
          <h2>계산기를 쓸 때 알아 둘 점</h2>
          <ul>
            <li>3.3%는 세금을 미리 떼는 비율이지 최종 세율이 아니에요. 종합소득세는 다른 소득과 경비, 공제를 더해 다시 계산해요.</li>
            <li>건강보험·국민연금은 이 계산기에 들어 있지 않아요. 지역가입자라면 따로 부과될 수 있어요.</li>
            <li>세금을 뗄 때 쓰는 비율은 업종에 따라 달라요. 일부 인적용역과 봉사료 등은 비율이 다를 수 있어요.</li>
            <li>연간 합계는 같은 금액을 반복해서 받는다고 가정한 단순 곱셈이에요.</li>
          </ul>
          <h2>많이 하는 실수 3가지</h2>
          <ol className="tool-steps">
            <li>3.3%를 최종 세금으로 착각해요. 실제로는 미리 낸 금액이라 종합소득세 신고 결과에 따라 환급이나 추가 납부가 생겨요.</li>
            <li>실수령액에 0.033을 곱해 세전을 구해요. 세금은 세전 금액 기준이라 실수령액 ÷ 0.967로 구해야 맞아요.</li>
            <li>5월 신고를 건너뛰어요. 신고하지 않으면 미리 낸 세금과 실제 세금의 차이를 정리할 기회가 없어요.</li>
          </ol>
          <h2>자주 묻는 질문</h2>
          {FAQ_ITEMS.map(([q, a]) => (
            <div key={q}>
              <h3>{q}</h3>
              <p>{a}</p>
            </div>
          ))}
          <h2>근거 자료</h2>
          <ul>
            <li><a href="https://www.law.go.kr/법령/소득세법/제129조" target="_blank" rel="noopener noreferrer">소득세법 제129조</a> — 원천징수세율</li>
            <li><a href="https://www.law.go.kr/법령/소득세법/제127조" target="_blank" rel="noopener noreferrer">소득세법 제127조</a> — 원천징수의무</li>
            <li><a href="https://www.law.go.kr/법령/지방세법/제103조의13" target="_blank" rel="noopener noreferrer">지방세법 제103조의13</a> — 개인지방소득세 특별징수</li>
            <li><Link href="/tools/net-pay">월급 실수령액 계산기</Link> · <Link href="/tools/severance-pay">퇴직금 계산기</Link></li>
          </ul>
        </article>
      </div>
      <JsonLd data={[breadcrumbLd, appLd, faqLd]} />
    </>
  );
}
