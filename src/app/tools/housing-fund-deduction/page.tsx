import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { HousingFundDeductionCalculator } from "@/components/tools/HousingFundDeductionCalculator";
import { SITE } from "@/lib/site";

const path = "/tools/housing-fund-deduction";
const title = "2026 연말정산 주택자금 소득공제 계산기 — 전세대출 40%·청약저축·주담대 이자 한도";
const description =
  "전세대출 원리금 40%, 주택청약종합저축 40%, 주택담보대출 이자를 한 번에 계산해요. 합산 한도 400만원과 대출 조건별 600만~2,000만원 한도를 적용하고 줄어드는 세금까지 보여 줘요.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: "website", url: `${SITE.url}${path}`, title, description, locale: "ko_KR" },
  twitter: { card: "summary", title, description },
};

export default function HousingFundDeductionToolPage() {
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
      { "@type": "ListItem", position: 3, name: "주택자금 소득공제 계산기", item: url },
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
            <span aria-current="page">주택자금 소득공제 계산기</span>
          </nav>
          <p className="eyebrow">2026년 귀속 · 연말정산 도구</p>
          <h1 className="tool-hero__title">{title}</h1>
          <p className="tool-hero__desc">{description}</p>
        </div>
      </section>

      <div className="wrap tool-wrap">
        <HousingFundDeductionCalculator />
        <AdSlot slot="inArticleTop" label="계산기 아래 광고" />
        <article className="tool-doc prose">
          <h2>주택자금 소득공제는 이렇게 계산해요</h2>
          <ol className="tool-steps">
            <li>전세대출 원리금 상환액(올해 갚은 원금과 이자)의 40%와, 주택청약종합저축 납입액(연 300만원까지)의 40%를 각각 구해요.</li>
            <li>두 금액을 더해서 연 400만원을 넘으면 400만원까지만 인정해요.</li>
            <li>주택담보대출(장기주택저당차입금) 이자가 있으면 위 금액에 이자를 더하고, 대출 조건별 한도(600만·800만·1,800만·2,000만원)까지만 인정해요.</li>
            <li>최종 공제액에 내 소득세율을 곱한 만큼 소득세가 줄고, 지방소득세는 그 10%가 같이 줄어요.</li>
          </ol>
          <p>
            세 가지 모두 세금에서 바로 빼는 세액공제가 아니라, 세금을 매기는 소득을 줄여 주는 소득공제예요. 그래서 공제액이 그대로 돌려받는 돈이 되지 않고, 내 세율을 곱한 만큼만 줄어요. 청약저축과 전세대출 공제의 요건은 <Link href="/posts/housing-subscription-lease-loan-deduction-2026">주택청약종합저축·주택임차차입금 소득공제 가이드</Link>에 자세히 적었어요.
          </p>
          <h2>계산 예시로 결과를 확인해 봐요</h2>
          <table>
            <thead>
              <tr><th>상황</th><th>소득공제액</th><th>소득세 감소 (15%)</th><th>소득세 감소 (24%)</th></tr>
            </thead>
            <tbody>
              <tr><td>전세대출 상환 800만원 + 청약저축 300만원</td><td>320만 + 120만 = 440만원 → 400만원 (합산 한도)</td><td>600,000원</td><td>960,000원</td></tr>
              <tr><td>전세대출 상환 300만원만</td><td>120만원</td><td>180,000원</td><td>288,000원</td></tr>
              <tr><td>청약저축 240만원만</td><td>96만원</td><td>144,000원</td><td>230,400원</td></tr>
              <tr><td>주담대 이자 1,500만원, 15년 이상·고정금리+비거치식</td><td>1,500만원 (한도 2,000만원 이내)</td><td>2,250,000원</td><td>3,600,000원</td></tr>
              <tr><td>주담대 이자 1,500만원 + 청약저축 300만원, 15년 이상·둘 다 아님</td><td>청약 120만 + 이자 1,500만 = 1,620만원 → 800만원 (한도)</td><td>1,200,000원</td><td>1,920,000원</td></tr>
              <tr><td>주담대 이자 900만원, 10년 이상·고정금리</td><td>900만원 → 600만원 (한도)</td><td>900,000원</td><td>1,440,000원</td></tr>
              <tr><td>전세대출 상환 1,000만원 + 청약저축 300만원 + 주담대 이자 1,200만원, 15년 이상·한쪽만 충족</td><td>작은 칸 400만원 + 이자 1,200만원 = 1,600만원 (한도 1,800만원 이내)</td><td>2,400,000원</td><td>3,840,000원</td></tr>
            </tbody>
          </table>
          <p>
            마지막 두 줄처럼 같은 이자라도 대출 조건에 따라 공제액이 크게 달라져요. 이 예시 값은 계산기와 같은 식으로 맞춰 봤어요. 전세대출 공제와 주담대 이자 공제를 동시에 받는 경우는 드물어요. 전세대출 공제는 과세기간 종료일 기준 무주택 세대여야 하고, 이자 공제는 집을 사서 대출을 받은 경우라서 보통 둘 중 하나만 해당해요.
          </p>
          <h2>세 공제 한눈에 비교</h2>
          <table>
            <thead>
              <tr><th>구분</th><th>공제액</th><th>대상</th><th>한도</th><th>근거</th></tr>
            </thead>
            <tbody>
              <tr><td>전세대출(주택임차차입금) 원리금</td><td>상환액의 40%</td><td>과세기간 종료일 현재 무주택 세대의 세대주, 국민주택규모 이하 주택 임차</td><td>청약저축 공제와 합쳐 연 400만원</td><td>소득세법 제52조 제4항</td></tr>
              <tr><td>주택청약종합저축 납입액</td><td>연 300만원까지 낸 금액의 40% (최대 120만원)</td><td>총급여 7,000만원 이하, 무주택 세대의 세대주 또는 세대주의 배우자</td><td>전세대출 공제와 합쳐 연 400만원</td><td>조세특례제한법 제87조 제2항 (2028년 12월 31일까지 납입분)</td></tr>
              <tr><td>주택담보대출(장기주택저당차입금) 이자</td><td>낸 이자 전액</td><td>무주택 또는 1주택 세대의 세대주, 취득 당시 기준시가 6억원 이하 주택</td><td>위 두 공제와 합쳐 600만~2,000만원</td><td>소득세법 제52조 제5항·제6항</td></tr>
            </tbody>
          </table>
          <h3>주택담보대출 이자 공제 한도 (2024년 1월 1일 이후 낸 이자)</h3>
          <table>
            <thead>
              <tr><th>상환기간</th><th>금리·상환 방식</th><th>연 한도</th></tr>
            </thead>
            <tbody>
              <tr><td>15년 이상</td><td>고정금리이면서 비거치식 분할상환</td><td>2,000만원</td></tr>
              <tr><td>15년 이상</td><td>고정금리이거나 비거치식 분할상환 (둘 중 하나)</td><td>1,800만원</td></tr>
              <tr><td>15년 이상</td><td>그 밖의 경우</td><td>800만원</td></tr>
              <tr><td>10년 이상</td><td>고정금리이거나 비거치식 분할상환 (둘 중 하나)</td><td>600만원</td></tr>
            </tbody>
          </table>
          <p>
            10년 이상 15년 미만이면서 고정금리도 비거치식도 아닌 대출은 조문에서 맞는 한도를 찾기 어려워서 계산기에 넣지 않았어요. 이런 대출이라면 은행이나 세무서에 공제 가능 여부를 먼저 확인해 보세요.
          </p>
          <h2>계산기를 쓸 때 알아 둘 점</h2>
          <ul>
            <li>결과는 참고용이에요. 소득공제는 과세표준을 줄이는 방식이라, 공제를 받아 세율 구간이 바뀌면 실제 절세액이 달라질 수 있어요.</li>
            <li>주택자금 소득공제는 특별소득공제라서, 신청하면 표준세액공제(연 13만원)는 받을 수 없어요. 다른 특별공제와 합쳐도 13만원에 못 미치면 표준세액공제가 나을 수 있어요.</li>
            <li>전세대출은 대출기관이 임대인 계좌로 직접 입금한 경우처럼 요건이 까다로워요. 간소화 서비스에서 조회되는지 먼저 확인해 보세요.</li>
            <li>세대주가 공제를 받지 않으면 요건을 갖춘 세대원이 받을 수 있는 경우가 있어요. 한 세대에서 중복으로 받지는 못해요.</li>
            <li>같은 연말정산 시즌에 <Link href="/tools/rent-tax-credit">월세 세액공제</Link>, <Link href="/tools/medical-expense">의료비 세액공제</Link>, <Link href="/tools/education-tax-credit">교육비 세액공제</Link>, <Link href="/tools/pension-tax-credit">연금저축·IRP 세액공제</Link>, <Link href="/tools/card-deduction">카드 소득공제</Link>와 <Link href="/tools/dependent-deduction">인적공제·자녀세액공제</Link>도 함께 계산해 보세요. 놓치기 쉬운 항목은 <Link href="/posts/year-end-tax-missed-deductions-2026">연말정산 놓친 공제 체크리스트</Link>에 정리했어요.</li>
          </ul>
          <h2>자주 묻는 질문</h2>
          <h3>월세 세액공제와 전세대출 소득공제를 같이 받을 수 있나요?</h3>
          <p>월세 세액공제는 월세를 내는 무주택 세대주가 대상이고, 전세대출 공제는 전세를 빌리며 낸 대출 상환액이 대상이에요. 한 집에서 월세와 전세대출이 겹치는 경우는 드물어요. 해당된다면 각 요건을 따로 확인해 보세요.</p>
          <h3>청약저축은 총급여가 7,000만원을 넘으면 공제가 안 되나요?</h3>
          <p>네, 청약저축 공제는 해당 연도 총급여 7,000만원 이하인 근로자만 받아요. 전세대출 원리금 공제에는 이런 총급여 문턱이 없어요(개인에게서 빌린 돈은 총급여 5,000만원 이하만 해당).</p>
          <h3>거치식과 비거치식은 뭐가 달라요?</h3>
          <p>거치식은 이자만 내는 기간이 길고, 비거치식은 이자만 내는 기간이 1년 이내이고 그 뒤로 원금도 갚아 가는 방식이에요. 비거치식이면 한도가 더 높아질 수 있어요.</p>
          <h2>근거 자료</h2>
          <ul>
            <li><a href="https://www.law.go.kr/법령/소득세법/제52조" target="_blank" rel="noopener noreferrer">소득세법 제52조</a> — 특별소득공제(제4항 임차차입금, 제5항·제6항 장기주택저당차입금)</li>
            <li><a href="https://www.law.go.kr/법령/조세특례제한법/제87조" target="_blank" rel="noopener noreferrer">조세특례제한법 제87조</a> — 주택청약종합저축 소득공제(제2항)</li>
            <li><a href="https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?cntntsId=239021&amp;mi=40609" target="_blank" rel="noopener noreferrer">국세청 주택임차차입금 원리금 상환액 소득공제 안내</a></li>
            <li><a href="https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?cntntsId=239020&amp;mi=40608" target="_blank" rel="noopener noreferrer">국세청 장기주택저당차입금 이자상환액 소득공제 안내</a></li>
          </ul>
        </article>
      </div>
      <JsonLd data={[breadcrumbLd, appLd]} />
    </>
  );
}