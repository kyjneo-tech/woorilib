import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { AnnualLeavePayCalculator } from "@/components/tools/AnnualLeavePayCalculator";
import { SITE } from "@/lib/site";

const path = "/tools/annual-leave-pay";
const title = "연차수당 계산기 2026, 미사용 연차 일수별 수당 계산법 (근로기준법)";
const description =
  "미사용 연차수당은 남은 연차 일수 × 1일 통상임금이에요. 시급·근속 개월·사용 연차를 넣으면 바로 계산하고, 근속별 표와 월급 환산법, 흔한 실수까지 정리했어요.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: "website", url: `${SITE.url}${path}`, title, description, locale: "ko_KR" },
  twitter: { card: "summary", title, description },
};

export default function AnnualLeavePayPage() {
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
      { "@type": "ListItem", position: 3, name: "연차수당 계산기", item: url },
    ],
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      ["연차는 몇 일 생기나요?", "근속 1년 미만은 개근한 달마다 1일(최대 11일), 1년 이상이고 출근율 80% 이상이면 15일이에요. 3년 이상이면 2년마다 1일씩 늘어 최대 25일이에요."],
      ["연차수당은 어떻게 계산하나요?", "미사용 연차일수에 1일 통상임금(시급 × 하루 소정근로시간)을 곱해요. 퇴직할 때 쓰지 못한 연차는 수당으로 받을 수 있어요."],
      ["반차를 쓰면 어떻게 세나요?", "반차는 0.5일로 계산해 사용한 일수에 더해요."],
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
            <span aria-current="page">연차수당 계산기</span>
          </nav>
          <p className="eyebrow">2026년 · 근로자</p>
          <h1 className="tool-hero__title">{title}</h1>
          <p className="tool-hero__desc">{description}</p>
        </div>
      </section>

      <div className="wrap tool-wrap">
        <AnnualLeavePayCalculator />
        <AdSlot slot="inArticleTop" label="계산기 아래 광고" />
        <article className="tool-doc prose">
          <h2>한 줄 답: 남은 연차 일수 × 1일 통상임금</h2>
          <p>월급을 받는다면 시급은 월 통상임금 ÷ 209시간(주 40시간, 주휴 포함 환산)으로 어림해서 넣으면 돼요. 예를 들어 월 통상임금 250만원이면 시급은 약 11,962원, 하루 8시간이면 1일 통상임금은 약 95,694원이에요.</p>
          <table>
            <thead>
              <tr><th>내 상황</th><th>먼저 확인할 것</th></tr>
            </thead>
            <tbody>
              <tr><td>퇴사를 앞두고 있어요</td><td>남은 연차가 몇 일인지, 마지막 근무일 기준으로 정산되는지 확인해요.</td></tr>
              <tr><td>재직 중인데 연차를 못 쓰고 있어요</td><td>회사가 연차 사용 촉진을 했는지에 따라 수당 지급 여부가 달라질 수 있어요.</td></tr>
              <tr><td>입사 1년이 안 됐어요</td><td>개근한 달마다 1일, 최대 11일까지만 생겨요.</td></tr>
              <tr><td>회사가 1월 1일 기준으로 연차를 줘요</td><td>첫해와 퇴직 해 일수가 달라질 수 있어서 취업규칙을 같이 봐요.</td></tr>
            </tbody>
          </table>
          <h2>많이 하는 실수 3가지</h2>
          <ul>
            <li>월급을 그대로 시급 자리에 넣어요. 시급이 아니라 월 통상임금 ÷ 209시간으로 바꿔서 넣어야 해요.</li>
            <li>반차를 1일로 세요. 반차는 0.5일이라 사용 일수에 0.5를 더해요.</li>
            <li>기본급만 넣어요. 정기적으로 받는 수당이 있으면 통상임금에 들어갈 수 있어서 실제 금액이 더 클 수 있어요.</li>
          </ul>          <h2>연차수당은 이렇게 계산해요</h2>
          <ol className="tool-steps">
            <li>먼저 발생 연차를 구해요. 근속 1년 미만은 한 달 개근할 때마다 1일(최대 11일), 1년 이상은 출근율 80% 이상이면 15일이에요.</li>
            <li>3년 이상 근속하면 최초 1년을 넘는 매 2년마다 1일이 더해져요. 3년차 16일, 5년차 17일이고 최대 25일이에요.</li>
            <li>미사용 연차 = 발생 연차 − 사용 연차예요. 연차수당 = 미사용 일수 × 1일 통상임금(시급 × 하루 소정근로시간)이에요.</li>
          </ol>
          <h2>계산 예시로 결과를 확인해 봐요</h2>
          <p>시급 10,320원, 하루 8시간(1일 통상임금 82,560원)에 연차를 하나도 쓰지 않았다고 가정한 예예요.</p>
          <table>
            <thead>
              <tr><th>근속</th><th>발생 연차</th><th>미사용 연차수당</th></tr>
            </thead>
            <tbody>
              <tr><td>6개월</td><td>6일</td><td>495,360원</td></tr>
              <tr><td>1년</td><td>15일</td><td>1,238,400원</td></tr>
              <tr><td>3년</td><td>16일</td><td>1,320,960원</td></tr>
              <tr><td>5년</td><td>17일</td><td>1,403,520원</td></tr>
              <tr><td>10년</td><td>19일</td><td>1,568,640원</td></tr>
              <tr><td>21년 이상</td><td>25일</td><td>2,064,000원</td></tr>
            </tbody>
          </table>
          <p>
            예를 들어 3년을 일했고 연차 5일을 썼다면 미사용은 16 − 5 = 11일이에요. 11 × 82,560원 = 908,160원이 연차수당 어림값이에요.
          </p>
          <h2>계산기를 쓸 때 알아 둘 점</h2>
          <ul>
            <li>회사가 입사일이 아닌 회계연도(1월 1일) 기준으로 연차를 운영하면 첫해와 퇴직 해의 일수가 달라질 수 있어요.</li>
            <li>회사가 법에 정한 방법으로 연차 사용을 촉진했는데도 쓰지 않았다면 수당 지급 의무가 없을 수 있어요.</li>
            <li>1일 통상임금은 정기적으로 받는 수당까지 포함해 정해요. 이 계산기는 입력한 시급만 써요.</li>
            <li>세금과 4대보험을 떼기 전 금액이에요. 월 소정근로일이 달라도 시급 × 하루 근로시간으로 단순 계산해요.</li>
          </ul>
          <p>퇴직금에 붙는 세금은 <Link href="/tools/retirement-income-tax">퇴직소득세 계산기</Link>로 단계별로 계산해 보세요.</p>
          <h2>자주 묻는 질문</h2>
          <h3>연차는 몇 일 생기나요?</h3>
          <p>근속 1년 미만은 개근한 달마다 1일(최대 11일), 1년 이상이고 출근율 80% 이상이면 15일이에요. 3년 이상이면 2년마다 1일씩 늘어 최대 25일이에요.</p>
          <h3>연차수당은 어떻게 계산하나요?</h3>
          <p>미사용 연차일수에 1일 통상임금(시급 × 하루 소정근로시간)을 곱해요. 퇴직할 때 쓰지 못한 연차는 수당으로 받을 수 있어요.</p>
          <h3>반차를 쓰면 어떻게 세나요?</h3>
          <p>반차는 0.5일로 계산해 사용한 일수에 더해요.</p>
          <h2>근거 자료</h2>
          <ul>
            <li><a href="https://www.law.go.kr/법령/근로기준법/제60조" target="_blank" rel="noopener noreferrer">근로기준법 제60조</a> — 연차 유급휴가</li>
            <li><a href="https://www.law.go.kr/법령/근로기준법/제61조" target="_blank" rel="noopener noreferrer">근로기준법 제61조</a> — 연차 유급휴가의 사용 촉진</li>
            <li><a href="https://www.law.go.kr/법령/근로기준법시행령/제5조" target="_blank" rel="noopener noreferrer">근로기준법 시행령 제5조</a> — 통상임금</li>
            <li>함께 보면 좋은 계산기: <Link href="/tools/severance-pay">퇴직금 계산기</Link> · <Link href="/tools/weekly-holiday-pay">주휴수당 계산기</Link> · <Link href="/tools/net-pay">월급 실수령액 계산기</Link> · <Link href="/tools/unemployment-benefit">실업급여 계산기</Link></li>
          </ul>
        </article>
      </div>
      <JsonLd data={[breadcrumbLd, appLd, faqLd]} />
    </>
  );
}