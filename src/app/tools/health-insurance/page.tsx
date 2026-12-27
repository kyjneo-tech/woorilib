import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { HealthInsuranceCalculator } from "@/components/tools/HealthInsuranceCalculator";
import { SITE } from "@/lib/site";

const path = "/tools/health-insurance";
const title = "2026 건강보험료 계산기 — 월급으로 직장인 건강보험·장기요양 계산";
const description = "월 총급여와 비과세 수당을 넣으면 2026년 직장가입자 건강보험료(3.595%)와 장기요양보험료(13.14%) 본인 부담액을 계산해요. 회사 부담분과 국민연금 참고액도 함께 보여 줘요.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: "website", url: `${SITE.url}${path}`, title, description, locale: "ko_KR" },
  twitter: { card: "summary", title, description },
};

const FAQ_ITEMS = [
  ["건강보험료는 월급의 몇 %인가요?", "2026년 직장가입자 건강보험료율은 7.19%이고 회사와 반반 나눠 본인은 3.595%를 내요. 여기에 건강보험료의 13.14%인 장기요양보험료가 따로 붙어요."],
  ["비과세 수당은 왜 빼나요?", "건강보험료는 보수월액(비과세를 뺀 월급)에 보험료율을 곱해요. 식대 월 20만 원 이하 같은 비과세 금액은 기준에서 빠져요."],
  ["연말에 건강보험료가 더 나오는 이유는 뭔가요?", "매년 3~4월에 전년도 실제 보수로 정산해요. 연봉이 오르면 추가로 내고, 줄면 돌려받아요."],
  ["월급이 같으면 다른 회사도 보험료가 같나요?", "같은 보수월액이면 같아요. 다만 상한(월 보수 약 1억 2천만 원대)과 하한이 있어서 아주 높거나 낮으면 달라져요."],
];

export default function HealthInsurancePage() {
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
      { "@type": "ListItem", position: 3, name: "건강보험료 계산기", item: url },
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
            <span aria-current="page">건강보험료 계산기</span>
          </nav>
          <p className="eyebrow">2026년 · 월급에서 빠지는 건강보험료 미리 확인</p>
          <h1 className="tool-hero__title">{title}</h1>
          <p className="tool-hero__desc">{description}</p>
        </div>
      </section>

      <div className="wrap tool-wrap">
        <HealthInsuranceCalculator />
        <AdSlot slot="inArticleTop" label="계산기 아래 광고" />
        <article className="tool-doc prose">
          <h2>계산 순서</h2>
          <ol>
            <li>보수월액 = 월 총급여 − 비과세 수당</li>
            <li>건강보험료(본인) = 보수월액 × 7.19% ÷ 2 = 보수월액 × 3.595%</li>
            <li>장기요양보험료 = 건강보험료 × 13.14%</li>
            <li>본인 부담 월 합계 = 건강보험료 + 장기요양보험료 (회사가 같은 금액을 따로 부담)</li>
          </ol>
          <h2>보험료율 표 (2026년)</h2>
          <table>
            <thead>
              <tr><th>항목</th><th>요율</th><th>본인 부담</th></tr>
            </thead>
            <tbody>
              <tr><td>건강보험료</td><td>보수월액의 7.19%</td><td>3.595%</td></tr>
              <tr><td>장기요양보험료</td><td>건강보험료의 13.14%</td><td>회사와 반반</td></tr>
              <tr><td>국민연금(참고)</td><td>기준소득월액의 9.5%</td><td>4.75%</td></tr>
            </tbody>
          </table>
          <h2>계산 예시 1: 월 총급여 350만 원, 비과세 없음</h2>
          <p>
            건강보험료는 3,500,000 × 3.595% ≈ 125,820원(10원 단위 절사)이에요.
            장기요양보험료는 125,820 × 13.14% ≈ 16,530원이라 본인 부담은 월 약 142,350원이에요.
          </p>
          <h2>계산 예시 2: 월 총급여 300만 원, 식대 비과세 20만 원</h2>
          <p>
            보수월액은 280만 원이에요. 건강보험료는 약 100,660원, 장기요양보험료는 약 13,220원으로
            본인 부담은 월 약 113,880원이에요.
          </p>
          <h2>계산기를 쓸 때 알아 둘 점</h2>
          <ul>
            <li>보수월액 상한·하한과 소득월액 보험료(월급 외 소득이 많은 경우)는 반영하지 않았어요.</li>
            <li>피부양자 등록 조건, 지역가입자, 휴직·육아휴직 보험료 경감은 계산에 넣지 않았어요.</li>
            <li>요율은 매년 바뀌어서 급여명세서와 국민건강보험공단 안내를 꼭 확인해요.</li>
          </ul>
          <p>사업주 몫과 고용·국민연금까지 한 번에 보려면 <Link href="/tools/social-insurance">4대보험 계산기</Link>를 써 보세요.</p>
          <h2>자주 묻는 질문</h2>
          {FAQ_ITEMS.map(([q, a]) => (
            <div key={q}>
              <h3>{q}</h3>
              <p>{a}</p>
            </div>
          ))}
          <h2>근거 자료</h2>
          <ul>
            <li><a href="https://www.law.go.kr/법령/국민건강보험법/제69조" target="_blank" rel="noopener noreferrer">국민건강보험법 제69조</a> — 보험료와 보험료율</li>
            <li><a href="https://www.nhis.or.kr" target="_blank" rel="noopener noreferrer">국민건강보험공단</a> — 보험료율·보험료 조회</li>
            <li><Link href="/tools/net-pay">월급 실수령액 계산기</Link> · <Link href="/tools/income-tax">종합소득세 계산기</Link></li>
          </ul>
        </article>
      </div>
      <JsonLd data={[breadcrumbLd, appLd, faqLd]} />
    </>
  );
}
