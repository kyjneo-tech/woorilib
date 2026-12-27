import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { EarnedIncomeDeductionCalculator } from "@/components/tools/EarnedIncomeDeductionCalculator";
import { SITE } from "@/lib/site";

const path = "/tools/earned-income-deduction";
const title = "2026 근로소득공제 계산기 — 총급여 구간별 공제액·근로소득금액·한도 2,000만원";
const description =
  "연간 급여와 비과세 소득을 넣으면 총급여액, 구간별 근로소득공제액, 근로소득금액을 계산해 줘요. 공제 한도 2,000만원에 닿는 급여와 계산 예시 표도 담았어요.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: "website", url: `${SITE.url}${path}`, title, description, locale: "ko_KR" },
  twitter: { card: "summary", title, description },
};

export default function EarnedIncomeDeductionToolPage() {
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
      { "@type": "ListItem", position: 3, name: "근로소득공제 계산기", item: url },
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
            <span aria-current="page">근로소득공제 계산기</span>
          </nav>
          <p className="eyebrow">2026년 귀속 · 연말정산 도구</p>
          <h1 className="tool-hero__title">{title}</h1>
          <p className="tool-hero__desc">{description}</p>
        </div>
      </section>

      <div className="wrap tool-wrap">
        <EarnedIncomeDeductionCalculator />
        <AdSlot slot="inArticleTop" label="계산기 아래 광고" />
        <article className="tool-doc prose">
          <h2>근로소득공제는 이렇게 계산해요</h2>
          <ol className="tool-steps">
            <li>1년 동안 받은 급여(상여·수당 포함)에서 식대·자가운전보조금 같은 비과세 소득을 빼요. 이 금액이 총급여액이에요.</li>
            <li>총급여액이 어느 구간인지 확인하고 아래 표의 식으로 근로소득공제를 구해요.</li>
            <li>공제액이 2,000만원을 넘으면 2,000만원만 공제해요.</li>
            <li>총급여액에서 근로소득공제를 빼면 근로소득금액이에요. 이 값에서 인적공제·보험료 공제 등을 더 빼야 세금을 매기는 과세표준이 돼요.</li>
          </ol>
          <p>
            근로소득공제는 회사원이 따로 신청하지 않아도 자동으로 적용돼요. 일 단위로 받는 일용근로자는 이 표 대신 하루 15만원을 공제해요.
          </p>
          <h2>총급여액 구간별 공제액</h2>
          <table>
            <thead>
              <tr><th>총급여액</th><th>근로소득공제액</th></tr>
            </thead>
            <tbody>
              <tr><td>500만원 이하</td><td>총급여액 × 70%</td></tr>
              <tr><td>500만원 초과 1,500만원 이하</td><td>350만원 + (500만원 초과분 × 40%)</td></tr>
              <tr><td>1,500만원 초과 4,500만원 이하</td><td>750만원 + (1,500만원 초과분 × 15%)</td></tr>
              <tr><td>4,500만원 초과 1억원 이하</td><td>1,200만원 + (4,500만원 초과분 × 5%)</td></tr>
              <tr><td>1억원 초과</td><td>1,475만원 + (1억원 초과분 × 2%), 최대 2,000만원</td></tr>
            </tbody>
          </table>
          <p>
            한도 2,000만원에 닿는 급여는 1,475만원 + (총급여액 − 1억원) × 2% = 2,000만원이 되는 3억 6,250만원이에요. 그보다 많이 받아도 공제는 늘지 않아요.
          </p>
          <h2>총급여별 계산 예시</h2>
          <table>
            <thead>
              <tr><th>총급여액</th><th>근로소득공제</th><th>근로소득금액</th><th>공제 비율</th></tr>
            </thead>
            <tbody>
              <tr><td>500만원</td><td>350만원</td><td>150만원</td><td>70.0%</td></tr>
              <tr><td>1,200만원</td><td>630만원</td><td>570만원</td><td>52.5%</td></tr>
              <tr><td>2,400만원</td><td>885만원</td><td>1,515만원</td><td>36.9%</td></tr>
              <tr><td>3,380만원</td><td>1,032만원</td><td>2,348만원</td><td>30.5%</td></tr>
              <tr><td>4,500만원</td><td>1,200만원</td><td>3,300만원</td><td>26.7%</td></tr>
              <tr><td>6,000만원</td><td>1,275만원</td><td>4,725만원</td><td>21.3%</td></tr>
              <tr><td>8,000만원</td><td>1,375만원</td><td>6,625만원</td><td>17.2%</td></tr>
              <tr><td>1억 5,000만원</td><td>1,575만원</td><td>1억 3,425만원</td><td>10.5%</td></tr>
              <tr><td>3억 6,250만원</td><td>2,000만원 (한도)</td><td>3억 4,250만원</td><td>5.5%</td></tr>
            </tbody>
          </table>
          <p>
            3,380만원 줄은 국세청 안내의 사례와 같은 값(공제 1,032만원, 근로소득금액 2,348만원)이에요. 나머지도 계산기와 같은 식으로 맞춰 봤어요. 월급이 오를수록 공제액은 늘지만 공제가 차지하는 비율은 계속 줄어요.
          </p>
          <h2>총급여액을 잘못 넣기 쉬운 부분</h2>
          <table>
            <thead>
              <tr><th>헷갈리는 항목</th><th>총급여액에 포함?</th><th>메모</th></tr>
            </thead>
            <tbody>
              <tr><td>상여금·성과급·명절 보너스</td><td>포함</td><td>월급만 12배 하면 총급여액이 작게 나와요.</td></tr>
              <tr><td>식대 월 20만원 이내</td><td>제외 (비과세)</td><td>회사가 식사를 주지 않고 식대를 줄 때예요.</td></tr>
              <tr><td>자가운전보조금 월 20만원 이내</td><td>제외 (비과세)</td><td>본인 명의 차량 요건 등은 회사에 확인해요.</td></tr>
              <tr><td>국민연금·건강보험료 본인 부담분</td><td>포함</td><td>월급에서 빠지기 전 금액을 쓰고, 보험료는 뒤에서 따로 공제돼요.</td></tr>
              <tr><td>한 해에 두 회사에서 받은 급여</td><td>합산</td><td>두 곳의 급여를 더해 한 번에 공제를 계산해요.</td></tr>
            </tbody>
          </table>
          <h2>계산기를 쓸 때 알아 둘 점</h2>
          <ul>
            <li>이 계산기는 근로소득금액까지만 구해요. 이어서 세금을 알고 싶다면 <Link href="/tools/income-tax">종합소득세 계산기</Link>와 <Link href="/tools/net-pay">월급 실수령액 계산기</Link>를 같이 써 보세요.</li>
            <li>근로소득금액은 기부금 공제 한도를 정할 때도 쓰여요. <Link href="/tools/donation-deduction">기부금 공제 계산기</Link>에서 한도를 확인해요.</li>
            <li>총급여액이 신용카드 최소 사용액(25%)과 월세 세액공제 요건에도 쓰여요. <Link href="/tools/card-deduction">신용카드 소득공제 계산기</Link>와 <Link href="/tools/rent-tax-credit">월세 세액공제 계산기</Link>도 봐 주세요.</li>
            <li>가족을 올려 인적공제를 받는 방법은 <Link href="/tools/dependent-deduction">인적공제 계산기</Link>에 정리했어요. 놓친 공제는 <Link href="/posts/year-end-tax-missed-deductions-2026">연말정산 놓친 공제 체크리스트</Link>에서 확인해요.</li>
            <li>월급에서 빠지는 국민연금·건강보험 등은 <Link href="/tools/social-insurance">4대보험 계산기</Link>에서 근로자·사업주 몫으로 나눠 볼 수 있어요.</li>
            <li>중소기업에 다니는 청년이라면 <Link href="/tools/sme-employee-tax-reduction">중소기업 취업자 소득세 감면 계산기</Link>로 감면까지 확인해 보세요.</li>
            <li>2026년 12월 22일 개정된 소득세법(2027년 1월 1일 시행)에서도 제47조 공제 구간과 한도는 그대로예요.</li>
          </ul>
          <h2>자주 묻는 질문</h2>
          <h3>근로소득공제와 근로소득세액공제는 같은 건가요?</h3>
          <p>달라요. 근로소득공제는 소득에서 먼저 빼는 공제이고, 근로소득세액공제는 계산된 세금에서 빼는 공제예요. 이 계산기는 앞의 근로소득공제만 다뤄요.</p>
          <h3>연봉이 같으면 공제액도 모두 같나요?</h3>
          <p>총급여액이 같으면 같아요. 다만 비과세 급여가 많은 사람은 총급여액이 작아져 공제액도 달라져요. 연봉이 아니라 총급여액이 기준이에요.</p>
          <h3>중간에 입사했거나 일부 달만 일했다면요?</h3>
          <p>1년 미만 근로자도 구간별 공제액을 줄이지 않고 전부 공제해요. 받은 급여만 총급여액에 넣으면 돼요.</p>
          <h3>총급여가 아주 적으면 공제가 더 많아지나요?</h3>
          <p>총급여액이 공제액보다 작은 경우에는 총급여액을 공제액으로 봐요. 그래서 근로소득금액은 0원보다 작아지지 않아요.</p>
          <h2>근거 자료</h2>
          <ul>
            <li><a href="https://www.law.go.kr/법령/소득세법/제47조" target="_blank" rel="noopener noreferrer">소득세법 제47조(근로소득공제)</a> — 구간별 공제액, 한도 2,000만원, 일용근로자 1일 15만원</li>
            <li><a href="https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?cntntsId=7871&mi=2304" target="_blank" rel="noopener noreferrer">국세청 근로소득 안내</a> — 구간별 근로소득공제 표와 계산 사례</li>
          </ul>
        </article>
      </div>
      <JsonLd data={[breadcrumbLd, appLd]} />
    </>
  );
}
