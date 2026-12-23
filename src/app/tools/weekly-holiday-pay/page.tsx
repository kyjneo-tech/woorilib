import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { WeeklyHolidayPayCalculator } from "@/components/tools/WeeklyHolidayPayCalculator";
import { SITE } from "@/lib/site";

const path = "/tools/weekly-holiday-pay";
const title = "2026 주휴수당 계산기 — 시급·근무시간으로 월급 환산";
const description =
  "시급과 일주일 근무시간을 넣으면 주휴수당, 1주 급여, 월 환산 급여를 바로 계산해요. 2026년 최저시급 10,320원 기준 예시와 법 근거도 함께 정리했어요.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: "website", url: `${SITE.url}${path}`, title, description, locale: "ko_KR" },
  twitter: { card: "summary", title, description },
};

export default function WeeklyHolidayPayPage() {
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
      { "@type": "ListItem", position: 3, name: "주휴수당 계산기", item: url },
    ],
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      ["주 15시간 미만이면 주휴수당이 없나요?", "네. 근로기준법 시행령 제30조에 따라 1주 소정근로시간이 15시간 미만이면 주휴일 규정이 적용되지 않아 주휴수당이 없어요."],
      ["결근한 주에도 주휴수당을 받나요?", "아니에요. 그 주에 소정근로일을 모두 일해야 해요. 다만 연차휴가나 법정 휴일 등으로 쉰 날은 출근한 것으로 보는 경우가 있어요."],
      ["월급 209시간은 어떻게 나오나요?", "주 40시간 근무자는 주휴 8시간을 더해 주 48시간이에요. 48 × 365 ÷ 7 ÷ 12 를 계산하면 약 208.57시간이고, 반올림해 209시간으로 써요."],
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
            <span aria-current="page">주휴수당 계산기</span>
          </nav>
          <p className="eyebrow">2026년 · 시급 근로자</p>
          <h1 className="tool-hero__title">{title}</h1>
          <p className="tool-hero__desc">{description}</p>
        </div>
      </section>

      <div className="wrap tool-wrap">
        <WeeklyHolidayPayCalculator />
        <AdSlot slot="inArticleTop" label="계산기 아래 광고" />
        <article className="tool-doc prose">
          <h2>주휴수당은 이렇게 계산해요</h2>
          <ol className="tool-steps">
            <li>1주 소정근로시간이 15시간 이상이고, 그 주의 근무일을 모두 일했는지 먼저 확인해요.</li>
            <li>주휴시간은 (주 소정근로시간 ÷ 40) × 8시간이에요. 주 40시간을 넘어도 최대 8시간까지만 인정돼요.</li>
            <li>주휴수당 = 주휴시간 × 시급이에요. 월급으로 바꿀 때는 (주 근로시간 + 주휴시간) × 365 ÷ 7 ÷ 12 를 곱해요.</li>
          </ol>
          <h2>계산 예시로 결과를 확인해 봐요</h2>
          <p>시급은 2026년 최저시급 10,320원으로 같고, 근무시간만 바꿔서 계산한 예예요.</p>
          <table>
            <thead>
              <tr><th>주 근무시간</th><th>주휴시간</th><th>1주 주휴수당</th><th>월 환산 급여(약)</th></tr>
            </thead>
            <tbody>
              <tr><td>40시간(주 5일 × 8시간)</td><td>8시간</td><td>82,560원</td><td>2,156,880원(209시간)</td></tr>
              <tr><td>30시간</td><td>6시간</td><td>61,920원</td><td>1,617,660원 안팎</td></tr>
              <tr><td>20시간</td><td>4시간</td><td>41,280원</td><td>1,078,440원 안팎</td></tr>
              <tr><td>14시간</td><td>해당 없음</td><td>0원</td><td>753,000원 안팎</td></tr>
            </tbody>
          </table>
          <p>
            주 40시간이면 10,320원 × 209시간 = 2,156,880원이에요. 월급제 계약이라면 급여명세서의 월 소정근로시간이 209시간인지 확인해 보세요. 주 14시간처럼 15시간에 1시간 모자라면 주휴수당이 사라져, 월 환산액이 비율보다 더 크게 줄어요.
          </p>
          <h2>계산기를 쓸 때 알아 둘 점</h2>
          <ul>
            <li>개근한 주를 가정해요. 결근이나 지각으로 소정근로일을 채우지 못하면 그 주의 주휴수당은 빠질 수 있어요.</li>
            <li>주 40시간을 넘는 연장근로의 가산수당(50%)과 야간·휴일 근로 가산은 포함하지 않아요.</li>
            <li>세금과 4대보험을 떼기 전 금액이에요. 실수령액은 이보다 적어요.</li>
            <li>포괄임금이나 월급제 계약은 주휴수당이 월급에 이미 포함돼 있을 수 있어요. 근로계약서의 임금 구성을 확인해 주세요.</li>
          </ul>
          <h2>자주 묻는 질문</h2>
          <h3>주 15시간 미만이면 주휴수당이 없나요?</h3>
          <p>네. 1주 소정근로시간이 15시간 미만이면 주휴일 규정이 적용되지 않아 주휴수당이 없어요. 초단시간 근로자라고 불러요.</p>
          <h3>결근한 주에도 주휴수당을 받나요?</h3>
          <p>그 주의 소정근로일을 모두 일해야 받아요. 다만 연차휴가나 법정 휴일 등으로 쉰 날은 출근한 것으로 보는 경우가 있어요.</p>
          <h3>월급 209시간은 어떻게 나오나요?</h3>
          <p>주 40시간 근무자는 주휴 8시간을 더해 주 48시간이에요. 48 × 365 ÷ 7 ÷ 12 를 계산하면 약 208.57시간이고, 반올림해 209시간으로 써요.</p>
          <p>퇴직할 때 남은 연차는 <Link href="/tools/annual-leave-pay">연차수당 계산기</Link>로 따로 계산해 보세요.</p>
          <h2>근거 자료</h2>
          <ul>
            <li><a href="https://www.law.go.kr/법령/근로기준법/제55조" target="_blank" rel="noopener noreferrer">근로기준법 제55조</a> — 휴일(주휴일)</li>
            <li><a href="https://www.law.go.kr/법령/근로기준법시행령/제30조" target="_blank" rel="noopener noreferrer">근로기준법 시행령 제30조</a> — 휴일(주 15시간 기준)</li>
            <li><a href="https://www.minimumwage.go.kr" target="_blank" rel="noopener noreferrer">최저임금위원회</a> — 2026년 최저임금 10,320원</li>
          </ul>
        </article>
      </div>
      <JsonLd data={[breadcrumbLd, appLd, faqLd]} />
    </>
  );
}
