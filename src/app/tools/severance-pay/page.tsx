import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { SeveranceCalculator } from "@/components/tools/SeveranceCalculator";
import { SITE } from "@/lib/site";

const path = "/tools/severance-pay";
const title = "2026 퇴직금 계산기 — 재직기간·최근 3개월 급여로 계산";
const description =
  "입사일, 퇴사일, 퇴직 전 3개월 급여를 넣으면 1일 평균임금과 예상 퇴직금을 바로 계산해요. 계산식과 예시, 법 근거도 함께 정리했어요.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: "website", url: `${SITE.url}${path}`, title, description, locale: "ko_KR" },
  twitter: { card: "summary", title, description },
};

export default function SeverancePayPage() {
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
      { "@type": "ListItem", position: 3, name: "퇴직금 계산기", item: url },
    ],
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      ["1년을 못 채우고 퇴사하면 퇴직금이 없나요?", "계속 근로기간이 1년 미만이면 법정 퇴직금이 없어요."],
      ["퇴직금은 퇴사 후 언제까지 받나요?", "지급 사유가 생긴 날부터 14일 이내에 지급해야 해요."],
      ["아르바이트나 계약직도 받을 수 있나요?", "1년 이상, 주 15시간 이상 일했다면 고용 형태와 상관없이 대상이에요."],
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
            <span aria-current="page">퇴직금 계산기</span>
          </nav>
          <p className="eyebrow">2026년 · 퇴사 예정자</p>
          <h1 className="tool-hero__title">{title}</h1>
          <p className="tool-hero__desc">{description}</p>
        </div>
      </section>

      <div className="wrap tool-wrap">
        <SeveranceCalculator />
        <AdSlot slot="inArticleTop" label="계산기 아래 광고" />
        <article className="tool-doc prose">
          <h2>퇴직금은 이렇게 계산해요</h2>
          <ol className="tool-steps">
            <li>1년 이상 일했고 주 15시간 이상 일했는지 먼저 확인해요.</li>
            <li>퇴직 전 3개월 임금 총액에 상여금(1년치의 3/12)과 연차수당(3/12)을 더해요.</li>
            <li>그 금액을 3개월 달력 일수로 나누면 1일 평균임금이에요.</li>
            <li>퇴직금 = 1일 평균임금 × 30일 × (재직일수 ÷ 365)예요.</li>
          </ol>
          <h2>계산 예시로 결과를 확인해 봐요</h2>
          <p>직전 3개월(92일) 임금 합계가 900만원, 상여금과 연차수당은 없는 경우예요.</p>
          <table>
            <thead>
              <tr><th>재직기간</th><th>재직일수</th><th>1일 평균임금</th><th>예상 퇴직금(약)</th></tr>
            </thead>
            <tbody>
              <tr><td>1년(365일)</td><td>365일</td><td>97,826원</td><td>2,934,780원</td></tr>
              <tr><td>2년(730일)</td><td>730일</td><td>97,826원</td><td>5,869,560원</td></tr>
              <tr><td>3년(1,095일)</td><td>1,095일</td><td>97,826원</td><td>8,804,340원</td></tr>
            </tbody>
          </table>
          <p>
            900만원 ÷ 92일 = 약 97,826원이 하루 평균임금이고, 여기에 30일을 곱하면 한 달 치 약 293만원이에요. 1년 일하면 이 한 달 치를 받는다고 보면 쉬워요. 상여금이 연 600만원이면 3/12인 150만원이 3개월 임금에 더해져요.
          </p>
          <h2>계산기를 쓸 때 알아 둘 점</h2>
          <ul>
            <li>평균임금보다 통상임금이 더 높으면 통상임금으로 계산해야 해요. 이 계산기는 평균임금만 써요.</li>
            <li>세금(퇴직소득세) 공제 전 금액이에요. IRP로 받으면 세금 처리가 달라질 수 있어요.</li>
            <li>입사 후 1년이 안 되거나 주 15시간 미만이면 법정 퇴직금 대상이 아니에요.</li>
            <li>확정기여형(DC)·확정급여형(DB) 퇴직연금 가입자는 지급 방식이 달라요. 회사 안내를 확인해 주세요.</li>
          </ul>
          <p>퇴직금에 붙는 세금은 <Link href="/tools/retirement-income-tax">퇴직소득세 계산기</Link>로 단계별로 계산해 보세요.</p>
          <h2>자주 묻는 질문</h2>
          <h3>1년을 못 채우고 퇴사하면 퇴직금이 없나요?</h3>
          <p>계속 근로기간이 1년 미만이면 법정 퇴직금이 없어요. 하루라도 모자라면 대상이 아니라서 퇴사일을 정할 때 재직일수를 꼭 세어 보세요.</p>
          <h3>퇴직금은 퇴사 후 언제까지 받나요?</h3>
          <p>사유가 생긴 날부터 14일 이내에 지급해야 해요. 당사자 합의로 연장할 수는 있어요.</p>
          <h3>아르바이트나 계약직도 받을 수 있나요?</h3>
          <p>고용 형태와 상관없이 1년 이상, 주 15시간 이상 일했다면 대상이에요.</p>
          <p>퇴직할 때 남은 연차는 <Link href="/tools/annual-leave-pay">연차수당 계산기</Link>로 따로 계산해 보세요.</p>
          <h2>근거 자료</h2>
          <ul>
            <li><a href="https://www.law.go.kr/법령/근로자퇴직급여보장법/제8조" target="_blank" rel="noopener noreferrer">근로자퇴직급여 보장법 제8조</a> — 퇴직금제도의 설정</li>
            <li><a href="https://www.law.go.kr/법령/근로기준법/제2조" target="_blank" rel="noopener noreferrer">근로기준법 제2조</a> — 평균임금의 정의</li>
            <li><a href="https://www.moel.go.kr" target="_blank" rel="noopener noreferrer">고용노동부</a> — 퇴직금 계산 안내</li>
          </ul>
        </article>
      </div>
      <JsonLd data={[breadcrumbLd, appLd, faqLd]} />
    </>
  );
}
