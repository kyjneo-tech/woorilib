import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { UnemploymentBenefitCalculator } from "@/components/tools/UnemploymentBenefitCalculator";
import { SITE } from "@/lib/site";

const path = "/tools/unemployment-benefit";
const title = "2026 실업급여 계산기 — 퇴사 전 3개월 급여로 구직급여 계산";
const description =
  "퇴직 전 3개월 임금과 고용보험 가입 기간을 넣으면 1일 구직급여, 소정급여일수, 총 예상 수급액을 바로 계산해요. 상한·하한액과 법 근거도 정리했어요.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: "website", url: `${SITE.url}${path}`, title, description, locale: "ko_KR" },
  twitter: { card: "summary", title, description },
};

export default function UnemploymentBenefitPage() {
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
      { "@type": "ListItem", position: 3, name: "실업급여 계산기", item: url },
    ],
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      ["실업급여는 얼마나 받을 수 있나요?", "평균임금의 60%가 기준이고 1일 하한 66,048원, 상한 68,100원 사이예요."],
      ["얼마나 일해야 신청할 수 있나요?", "퇴사 전 18개월 중 고용보험료를 낸 날이 180일 이상이어야 해요."],
      ["언제 신청하나요?", "퇴사 후 가능한 빨리 고용24에서 신청해요. 수급 기간은 퇴사 후 12개월 안이에요."],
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
            <span aria-current="page">실업급여 계산기</span>
          </nav>
          <p className="eyebrow">2026년 · 퇴사·이직 준비</p>
          <h1 className="tool-hero__title">{title}</h1>
          <p className="tool-hero__desc">{description}</p>
        </div>
      </section>

      <div className="wrap tool-wrap">
        <UnemploymentBenefitCalculator />
        <AdSlot slot="inArticleTop" label="계산기 아래 광고" />
        <article className="tool-doc prose">
          <h2>실업급여(구직급여)는 이렇게 계산해요</h2>
          <ol className="tool-steps">
            <li>퇴사 전 18개월 중 고용보험료를 낸 날이 180일 이상인지 먼저 확인해요.</li>
            <li>퇴직 전 3개월 임금 총액을 그 기간 달력 일수로 나눠 1일 평균임금을 구해요.</li>
            <li>1일 평균임금의 60%가 1일 구직급여예요. 단, 상한액과 하한액 사이로 맞춰져요.</li>
            <li>1일 구직급여 × 소정급여일수(나이·가입 기간별 120~270일)가 총 수급액이에요.</li>
          </ol>
          <h2>계산 예시로 결과를 확인해 봐요</h2>
          <p>
            직전 3개월(92일) 임금 합계가 900만원인 50세 미만 근로자예요. 1일 평균임금은 약 97,826원이고 60%는 약 58,695원이에요. 하한액 66,048원보다 낮아서 하한액이 적용돼요.
          </p>
          <table>
            <thead>
              <tr><th>가입 기간</th><th>소정급여일수(50세 미만)</th><th>1일 구직급여</th><th>총 예상액</th></tr>
            </thead>
            <tbody>
              <tr><td>1년 미만</td><td>120일</td><td>66,048원</td><td>7,925,760원</td></tr>
              <tr><td>1~3년 미만</td><td>150일</td><td>66,048원</td><td>9,907,200원</td></tr>
              <tr><td>3~5년 미만</td><td>180일</td><td>66,048원</td><td>11,888,640원</td></tr>
              <tr><td>5~10년 미만</td><td>210일</td><td>66,048원</td><td>13,870,080원</td></tr>
              <tr><td>10년 이상</td><td>240일</td><td>66,048원</td><td>15,851,520원</td></tr>
            </tbody>
          </table>
          <p>
            월급이 높은 사람은 상한액(1일 68,100원)에서 막혀요. 하한액은 2026년 최저시급 10,320원 × 8시간 × 80%로 계산해 66,048원이에요.
          </p>
          <h2>계산기를 쓸 때 알아 둘 점</h2>
          <ul>
            <li>자발적 퇴사는 원칙적으로 대상이 아니에요. 권고사직, 계약 만료, 정당한 사유가 있는 자진 퇴사 등은 대상일 수 있어요.</li>
            <li>퇴사 후 12개월이 지나면 남은 급여일수가 있어도 받을 수 없어요.</li>
            <li>구직활동을 해야 하고 취업하면 급여가 중단돼요.</li>
            <li>상한액은 해마다 바뀔 수 있어요. 계산기의 상한액 칸은 직접 고칠 수 있게 해 뒀어요.</li>
          </ul>
          <h2>자주 묻는 질문</h2>
          <h3>실업급여는 얼마나 받을 수 있나요?</h3>
          <p>평균임금의 60%가 기준이고 1일 하한 66,048원, 상한 68,100원 사이예요. 30일로 보면 약 198만~204만원 범위예요.</p>
          <h3>얼마나 일해야 신청할 수 있나요?</h3>
          <p>퇴사 전 18개월 동안 고용보험료를 낸 날이 합쳐서 180일 이상이어야 해요.</p>
          <h3>언제 신청하나요?</h3>
          <p>퇴사 후 가능한 빨리 고용24에서 신청해요. 수급 기간은 퇴사 후 12개월 안이에요.</p>
          <h2>근거 자료</h2>
          <ul>
            <li><a href="https://www.law.go.kr/법령/고용보험법/제40조" target="_blank" rel="noopener noreferrer">고용보험법 제40조</a> — 구직급여의 수급 요건</li>
            <li><a href="https://www.law.go.kr/법령/고용보험법/제45조" target="_blank" rel="noopener noreferrer">고용보험법 제45조</a> — 구직급여일액</li>
            <li><a href="https://www.law.go.kr/법령/고용보험법/제50조" target="_blank" rel="noopener noreferrer">고용보험법 제50조</a> — 소정급여일수</li>
            <li><a href="https://www.work24.go.kr" target="_blank" rel="noopener noreferrer">고용24</a> — 실업급여 신청 안내</li>
          </ul>
        </article>
      </div>
      <JsonLd data={[breadcrumbLd, appLd, faqLd]} />
    </>
  );
}
