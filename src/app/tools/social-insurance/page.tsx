import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { SocialInsuranceCalculator } from "@/components/tools/SocialInsuranceCalculator";
import { SITE } from "@/lib/site";

const path = "/tools/social-insurance";
const title = "2026 4대보험 계산기 — 근로자·사업주 부담액, 국민연금 상한 659만원 반영";
const description =
  "월급을 넣으면 국민연금 4.75%, 건강보험 3.595%, 장기요양, 고용보험을 근로자와 사업주 몫으로 나눠 계산해요. 7월에 바뀐 기준소득월액 상한 659만원과 계산 예시 표도 담았어요.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: "website", url: `${SITE.url}${path}`, title, description, locale: "ko_KR" },
  twitter: { card: "summary", title, description },
};

export default function SocialInsuranceToolPage() {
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
      { "@type": "ListItem", position: 3, name: "4대보험 계산기", item: url },
    ],
  };
  const faqs: [string, string][] = [
    ["2026년 4대보험 요율은 얼마인가요?", "근로자 몫은 국민연금 4.75%, 건강보험 3.595%, 장기요양보험(건강보험료의 13.14%), 고용보험 0.9%예요. 사업주는 같은 비율에 더해 고용안정·직능 0.25~0.85%와 산재보험 전액을 내요."],
    ["국민연금 기준소득월액 상한은 얼마인가요?", "2026년 6월분까지는 637만원, 7월분부터 2027년 6월분까지는 659만원이에요. 하한은 40만원에서 41만원으로 바뀌었어요."],
    ["월급이 상한보다 많으면 국민연금은 어떻게 되나요?", "상한액까지만 보험료를 매겨요. 7월 이후에는 659만원 × 4.75%로 근로자 몫 최대 약 313,000원이에요."],
    ["산재보험은 근로자도 내나요?", "아니에요. 일반 근로자는 내지 않고 사업주가 전액 부담해요. 요율은 업종마다 달라요."],
  ];
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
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
            <span aria-current="page">4대보험 계산기</span>
          </nav>
          <p className="eyebrow">2026년 · 근로자와 사업주</p>
          <h1 className="tool-hero__title">{title}</h1>
          <p className="tool-hero__desc">{description}</p>
        </div>
      </section>

      <div className="wrap tool-wrap">
        <SocialInsuranceCalculator />
        <AdSlot slot="inArticleTop" label="계산기 아래 광고" />
        <article className="tool-doc prose">
          <h2>4대보험료는 이렇게 계산해요</h2>
          <ol className="tool-steps">
            <li>월 급여에서 월 20만원까지의 비과세 식대를 빼요. 남은 금액이 보험료를 매기는 기준이에요.</li>
            <li>국민연금은 이 금액을 상·하한 사이로 맞춘 기준소득월액에 4.75%를 곱해요. 건강보험은 3.595%, 고용보험은 0.9%를 곱해요.</li>
            <li>장기요양보험은 계산한 건강보험료에 13.14%를 곱해요.</li>
            <li>사업주는 국민연금·건강보험·장기요양을 근로자와 같은 금액으로 내고, 고용보험은 0.9%에 회사 규모별 요율을 더해요. 산재보험은 업종 요율로 전액 내요.</li>
          </ol>
          <h2>2026년 요율표</h2>
          <table>
            <thead>
              <tr><th>보험</th><th>전체 요율</th><th>근로자</th><th>사업주</th></tr>
            </thead>
            <tbody>
              <tr><td>국민연금</td><td>9.5%</td><td>4.75%</td><td>4.75%</td></tr>
              <tr><td>건강보험</td><td>7.19%</td><td>3.595%</td><td>3.595%</td></tr>
              <tr><td>장기요양</td><td>소득의 0.9448% (건강보험료의 13.14%)</td><td>절반</td><td>절반</td></tr>
              <tr><td>고용보험 실업급여</td><td>1.8%</td><td>0.9%</td><td>0.9%</td></tr>
              <tr><td>고용안정·직업능력개발</td><td>0.25~0.85%</td><td>없음</td><td>전액</td></tr>
              <tr><td>산재보험</td><td>업종별 (전 업종 평균 1.47%)</td><td>없음</td><td>전액</td></tr>
            </tbody>
          </table>
          <h2>월급별 계산 예시</h2>
          <p>
            비과세 식대 20만원, 2026년 7월 이후 기준, 상시근로자 150명 미만, 산재 요율 1.47%로 이 계산기가 낸 값이에요. 근로자 몫은 국민연금·건강·장기요양·고용보험의 합이에요.
          </p>
          <table>
            <thead>
              <tr><th>월 급여(세전)</th><th>국민연금 기준</th><th>근로자 합계</th><th>사업주 합계</th><th>노사 합계</th></tr>
            </thead>
            <tbody>
              <tr><td>2,500,000원</td><td>2,300,000원</td><td>223,490원</td><td>263,050원</td><td>486,540원</td></tr>
              <tr><td>3,000,000원</td><td>2,800,000원</td><td>272,070원</td><td>320,240원</td><td>592,310원</td></tr>
              <tr><td>4,000,000원</td><td>3,800,000원</td><td>369,260원</td><td>434,620원</td><td>803,880원</td></tr>
              <tr><td>5,000,000원</td><td>4,800,000원</td><td>466,430원</td><td>548,990원</td><td>1,015,420원</td></tr>
              <tr><td>6,000,000원</td><td>5,800,000원</td><td>563,590원</td><td>663,360원</td><td>1,226,950원</td></tr>
              <tr><td>7,000,000원</td><td>6,590,000원 (상한)</td><td>650,790원</td><td>767,760원</td><td>1,418,550원</td></tr>
              <tr><td>8,000,000원</td><td>6,590,000원 (상한)</td><td>700,470원</td><td>834,630원</td><td>1,535,100원</td></tr>
            </tbody>
          </table>
          <p>
            월 급여가 700만원을 넘으면 국민연금은 더 오르지 않아요. 700만원과 800만원 줄의 근로자 합계 차이가 약 49,680원뿐인 이유예요.
          </p>
          <h2>7월에 바뀐 상한, 월급 700만원이면 얼마나 달라질까</h2>
          <table>
            <thead>
              <tr><th>적용 시기</th><th>기준소득월액 하한</th><th>상한</th><th>월 700만원(식대 제외 680만원)의 근로자 국민연금</th></tr>
            </thead>
            <tbody>
              <tr><td>2026년 1~6월분</td><td>400,000원</td><td>6,370,000원</td><td>302,570원</td></tr>
              <tr><td>2026년 7월~2027년 6월분</td><td>410,000원</td><td>6,590,000원</td><td>313,020원</td></tr>
            </tbody>
          </table>
          <p>
            같은 월급이라도 7월 이후 국민연금이 한 달에 10,450원 늘어요. 계산기의 &lsquo;국민연금 적용 시기&rsquo;를 바꿔 지난 급여명세서도 맞춰 볼 수 있어요.
          </p>
          <h2>계산기를 쓸 때 알아 둘 점</h2>
          <ul>
            <li>국민연금은 실제 월급이 아니라 회사가 신고한 기준소득월액으로 매겨요. 보통 전년도 소득으로 해마다 7월에 다시 정해서, 올해 월급이 올라도 반영은 늦어질 수 있어요.</li>
            <li>건강보험은 4월에 전년도 보수총액으로 정산하고 새 보수월액을 적용해요. 정산 달에는 급여명세서 금액이 달라질 수 있어요.</li>
            <li>이 계산기는 10원 미만을 버려요. 상한 기준 국민연금은 계산식으로 313,025원이지만 10원 미만을 버려 313,020원으로 보여 줘요.</li>
            <li>65세 이후 새로 고용된 사람 등은 실업급여용 고용보험료를 내지 않을 수 있어요.</li>
            <li>세금까지 빼고 통장에 찍힐 금액은 <Link href="/tools/net-pay">월급 실수령액 계산기</Link>에서, 건강보험만 따로 보려면 <Link href="/tools/health-insurance">건강보험료 계산기</Link>에서 확인해요.</li>
            <li>고용보험 수급 금액이 궁금하면 <Link href="/tools/unemployment-benefit">실업급여 계산기</Link>를, 연말정산에서 보험료가 어떻게 쓰이는지는 <Link href="/tools/earned-income-deduction">근로소득공제 계산기</Link>와 <Link href="/posts/year-end-tax-missed-deductions-2026">연말정산 놓친 공제 체크리스트</Link>를 봐 주세요.</li>
          </ul>
          <h2>자주 묻는 질문</h2>
          {faqs.map(([q, a]) => (
            <div key={q}>
              <h3>{q}</h3>
              <p>{a}</p>
            </div>
          ))}
          <h2>근거 자료</h2>
          <ul>
            <li><a href="https://www.nps.or.kr/pnsgdnc/newgdnc/getOHAE0001M1.do?pstId=ZZ202600000000000147" target="_blank" rel="noopener noreferrer">국민연금공단 2026년 기준소득월액 상·하한액 조정 안내</a> — 41만원·659만원, 2026.7.1.부터 적용</li>
            <li><a href="https://www.law.go.kr/LSW/admRulInfoR.do?admRulSeq=2100000274228" target="_blank" rel="noopener noreferrer">보건복지부고시 제2026-31호</a> — 기준소득월액 하한액·상한액 (2026. 7. 1. 시행)</li>
            <li><a href="https://www.nps.or.kr" target="_blank" rel="noopener noreferrer">국민연금공단</a> — 2026년 연금보험료율 9.5%</li>
            <li><a href="https://www.nhis.or.kr" target="_blank" rel="noopener noreferrer">국민건강보험공단</a> — 건강보험료율 7.19%, 장기요양보험료율</li>
            <li><a href="https://www.law.go.kr/법령/고용보험및산업재해보상보험의보험료징수등에관한법률시행령" target="_blank" rel="noopener noreferrer">고용보험 및 산업재해보상보험의 보험료징수 등에 관한 법률 시행령</a> — 고용보험·산재보험 요율</li>
          </ul>
        </article>
      </div>
      <JsonLd data={[breadcrumbLd, appLd, faqLd]} />
    </>
  );
}
