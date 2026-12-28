import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { RetirementIncomeTaxCalculator } from "@/components/tools/RetirementIncomeTaxCalculator";
import { SITE } from "@/lib/site";

const path = "/tools/retirement-income-tax";
const title = "2026 퇴직소득세 계산기 — 퇴직금 세금, 근속연수공제·환산급여공제 단계별 계산";
const description =
  "퇴직급여와 입사일·퇴직일을 넣으면 근속연수공제, 환산급여, 환산급여공제, 과세표준, 퇴직소득세와 지방소득세를 단계별로 계산해 줘요. 퇴직금별 계산 예시 표도 담았어요.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: "website", url: `${SITE.url}${path}`, title, description, locale: "ko_KR" },
  twitter: { card: "summary", title, description },
};

export default function RetirementIncomeTaxToolPage() {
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
      { "@type": "ListItem", position: 3, name: "퇴직소득세 계산기", item: url },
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
            <span aria-current="page">퇴직소득세 계산기</span>
          </nav>
          <p className="eyebrow">2026년 퇴직 · 퇴직금 세금 도구</p>
          <h1 className="tool-hero__title">{title}</h1>
          <p className="tool-hero__desc">{description}</p>
        </div>
      </section>

      <div className="wrap tool-wrap">
        <RetirementIncomeTaxCalculator />
        <AdSlot slot="inArticleTop" label="계산기 아래 광고" />
        <article className="tool-doc prose">
          <h2>퇴직소득세는 이렇게 계산해요</h2>
          <p>
            퇴직금은 월급처럼 다른 소득과 합치지 않고 따로 세금을 매겨요. 대신 오래 일한 사람이 세금을 덜 내도록 &quot;연 환산&quot; 방식으로 계산해요.
          </p>
          <ol className="tool-steps">
            <li>퇴직급여에서 근속연수공제를 빼요. 오래 일할수록 공제가 커져요.</li>
            <li>그 금액을 근속연수로 나누고 12를 곱해 &quot;환산급여&quot;를 구해요. 1년치 월급처럼 바꿔 보는 거예요.</li>
            <li>환산급여에서 구간별 환산급여공제를 빼면 퇴직소득과세표준이에요.</li>
            <li>과세표준에 종합소득세와 같은 기본세율(6~45%)을 곱해 환산산출세액을 구해요.</li>
            <li>환산산출세액을 12로 나누고 근속연수를 곱하면 퇴직소득세예요. 여기에 10%인 지방소득세가 따로 붙어요.</li>
          </ol>
          <p>근속연수는 입사일부터 퇴직일까지 세되, 1개월 미만 일수는 1개월로, 1년 미만 기간은 1년으로 봐요. 예를 들어 2년 3개월 일했다면 근속연수는 3년이에요.</p>
          <h2>근속연수공제</h2>
          <table>
            <thead>
              <tr><th>근속연수</th><th>공제액</th></tr>
            </thead>
            <tbody>
              <tr><td>5년 이하</td><td>100만원 × 근속연수</td></tr>
              <tr><td>5년 초과 10년 이하</td><td>500만원 + 200만원 × (근속연수 − 5년)</td></tr>
              <tr><td>10년 초과 20년 이하</td><td>1,500만원 + 250만원 × (근속연수 − 10년)</td></tr>
              <tr><td>20년 초과</td><td>4,000만원 + 300만원 × (근속연수 − 20년)</td></tr>
            </tbody>
          </table>
          <h2>환산급여공제</h2>
          <table>
            <thead>
              <tr><th>환산급여</th><th>공제액</th></tr>
            </thead>
            <tbody>
              <tr><td>800만원 이하</td><td>환산급여의 100%</td></tr>
              <tr><td>800만원 초과 7,000만원 이하</td><td>800만원 + (800만원 초과분 × 60%)</td></tr>
              <tr><td>7,000만원 초과 1억원 이하</td><td>4,520만원 + (7,000만원 초과분 × 55%)</td></tr>
              <tr><td>1억원 초과 3억원 이하</td><td>6,170만원 + (1억원 초과분 × 45%)</td></tr>
              <tr><td>3억원 초과</td><td>1억 5,170만원 + (3억원 초과분 × 35%)</td></tr>
            </tbody>
          </table>
          <h2>퇴직금별 계산 예시</h2>
          <table>
            <thead>
              <tr><th>퇴직급여</th><th>근속연수</th><th>과세표준</th><th>소득세</th><th>지방소득세</th></tr>
            </thead>
            <tbody>
              <tr><td>1,000만원</td><td>1년</td><td>4,270만원</td><td>428,750원</td><td>42,870원</td></tr>
              <tr><td>3,000만원</td><td>3년</td><td>4,270만원</td><td>1,286,250원</td><td>128,620원</td></tr>
              <tr><td>5,000만원</td><td>5년</td><td>4,270만원</td><td>2,143,750원</td><td>214,370원</td></tr>
              <tr><td>8,000만원</td><td>8년</td><td>4,022만 5,000원</td><td>3,182,500원</td><td>318,250원</td></tr>
              <tr><td>1억원</td><td>10년</td><td>3,940만원</td><td>3,875,000원</td><td>387,500원</td></tr>
              <tr><td>1억 5,000만원</td><td>15년</td><td>3,740만원</td><td>5,437,500원</td><td>543,750원</td></tr>
              <tr><td>2억원</td><td>20년</td><td>3,650만원</td><td>7,025,000원</td><td>702,500원</td></tr>
              <tr><td>3억원</td><td>25년</td><td>4,798만원</td><td>12,368,750원</td><td>1,236,870원</td></tr>
              <tr><td>5억원</td><td>30년</td><td>7,790만원</td><td>32,340,000원</td><td>3,234,000원</td></tr>
            </tbody>
          </table>
          <p>
            이 표는 계산기와 같은 식으로 맞춘 값이에요. 퇴직금이 1,000만원에서 5,000만원까지 늘어도 근속연수가 같은 비율로 늘면 연 환산급여가 같아서 세율이 같아요. 그래서 세금이 퇴직금에 거의 정비례해요. 같은 퇴직금이라도 오래 일할수록 근속연수공제가 커져 세금이 줄어요.
          </p>
          <h2>같은 퇴직금, 근속연수에 따라 달라지는 세금</h2>
          <p>
            퇴직금 1억원을 받아도 10년 일했다면 소득세가 약 387만 5,000원이에요. 퇴직금이 같아도 근속연수가 짧으면 환산급여가 커져 높은 세율 구간으로 올라가요. 근속연수가 한 해 차이로 달라질 수 있으니 퇴직일을 정할 때 입사 기념일 전후를 계산기로 비교해 보세요.
          </p>
          <h2>계산기를 쓸 때 알아 둘 점</h2>
          <ul>
            <li>이 계산기는 2013년 1월 1일 이후 입사해 퇴직급여를 한 번에 받는 경우를 기준으로 해요. 2012년 12월 31일 이전 근속분이 있으면 옛 규정이 섞여 값이 달라질 수 있어요.</li>
            <li>퇴직금이 얼마인지 모른다면 <Link href="/tools/severance-pay">퇴직금 계산기</Link>로 먼저 구해 보세요. 퇴직 때 남은 연차는 <Link href="/tools/annual-leave-pay">연차수당 계산기</Link>로 따로 계산해요(연차수당은 퇴직소득이 아니라 근로소득이에요).</li>
            <li>퇴직금을 IRP 같은 연금계좌로 받으면 그 시점에는 퇴직소득세를 내지 않고 연금으로 받을 때 나눠 내요. 연금계좌 납입과 세액공제는 <Link href="/tools/pension-tax-credit">연금저축·IRP 세액공제 계산기</Link>를 참고해요.</li>
            <li>퇴직 후 다른 소득과 합쳐 내는 종합소득세는 <Link href="/tools/income-tax">종합소득세 계산기</Link>로 따로 확인해요.</li>
            <li>퇴직하는 해 연말정산에서 빠뜨린 공제는 <Link href="/posts/year-end-tax-missed-deductions-2026">연말정산 놓친 공제 체크리스트</Link>에서 점검해요.</li>
            <li>퇴직하고 실업급여를 받을 수 있는지는 <Link href="/tools/unemployment-benefit">실업급여 계산기</Link>에서 볼 수 있어요.</li>
          </ul>
          <h2>자주 묻는 질문</h2>
          <h3>퇴직금도 월급처럼 소득세를 내나요?</h3>
          <p>퇴직금은 퇴직소득으로 분리해서 따로 세금을 계산해요. 월급과 합산하지 않고, 근속연수가 길수록 공제가 커서 세금이 줄어요.</p>
          <h3>회사가 세금을 알아서 떼고 주나요?</h3>
          <p>보통 회사가 퇴직소득세를 원천징수해서 떼고 나머지를 줘요. 이 계산기로 미리 어림해 보고 퇴직금 명세와 비교해 볼 수 있어요.</p>
          <h3>근속연수가 2년 3개월이면 몇 년으로 계산하나요?</h3>
          <p>1년 미만의 기간은 1년으로 보기 때문에 3년이에요. 계산기에 입사일과 퇴직일을 넣으면 자동으로 계산해 줘요.</p>
          <h3>퇴직금을 IRP로 받으면 세금이 사라지나요?</h3>
          <p>사라지는 게 아니라 미뤄져요. 연금계좌로 옮기면 퇴직소득세를 바로 내지 않고, 나중에 연금으로 받을 때 떼요.</p>
          <h2>근거 자료</h2>
          <ul>
            <li><a href="https://www.law.go.kr/법령/소득세법/제48조" target="_blank" rel="noopener noreferrer">소득세법 제48조(퇴직소득공제)</a> — 근속연수공제, 환산급여, 환산급여공제 표</li>
            <li><a href="https://www.law.go.kr/법령/소득세법/제55조" target="_blank" rel="noopener noreferrer">소득세법 제55조(세율)</a> — 기본세율, 퇴직소득 산출세액을 12로 나누어 근속연수를 곱하는 방법</li>
            <li><a href="https://www.law.go.kr/법령/소득세법시행령/제105조" target="_blank" rel="noopener noreferrer">소득세법 시행령 제105조(근속연수)</a> — 근속연수 기산일과 제외 기간</li>
          </ul>
        </article>
      </div>
      <JsonLd data={[breadcrumbLd, appLd]} />
    </>
  );
}
