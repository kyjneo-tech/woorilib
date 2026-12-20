import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { RentTaxCreditCalculator } from "@/components/tools/RentTaxCreditCalculator";
import { SITE } from "@/lib/site";

const path = "/tools/rent-tax-credit";
const title = "2026 연말정산 월세 세액공제 계산기 — 공제율 15%·17%, 연 1,000만원 한도";
const description =
  "총급여와 월세로 월세 세액공제액을 계산해요. 총급여 5,500만원 기준 공제율 17%·15%, 연 1,000만원 한도, 무주택·주택 요건 판정까지 한 번에 확인해요.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: "website", url: `${SITE.url}${path}`, title, description, locale: "ko_KR" },
  twitter: { card: "summary", title, description },
};

export default function RentTaxCreditToolPage() {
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
      { "@type": "ListItem", position: 3, name: "월세 세액공제 계산기", item: url },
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
            <span aria-current="page">월세 세액공제 계산기</span>
          </nav>
          <p className="eyebrow">2026년 귀속 · 연말정산 도구</p>
          <h1 className="tool-hero__title">{title}</h1>
          <p className="tool-hero__desc">{description}</p>
        </div>
      </section>

      <div className="wrap tool-wrap">
        <RentTaxCreditCalculator />
        <AdSlot slot="inArticleTop" label="계산기 아래 광고" />
        <article className="tool-doc prose">
          <h2>월세 세액공제는 이렇게 계산해요</h2>
          <ol className="tool-steps">
            <li>올해 낸 월세를 모두 더해요. 중간에 이사했다면 두 집의 월세를 합쳐요.</li>
            <li>합계가 1,000만원을 넘으면 1,000만원까지만 인정돼요.</li>
            <li>총급여 5,500만원 이하(종합소득금액 4,500만원 이하)는 17%, 8,000만원 이하는 15%를 곱해요.</li>
            <li>계산된 금액이 내가 낼 세금(산출세액)에서 그대로 빠져요.</li>
          </ol>
          <p>
            대상 요건과 서류는{" "}
            <Link href="/posts/monthly-rent-tax-credit-2026">2026 월세 세액공제 조건 정리</Link>에서 자세히 볼 수 있어요.
          </p>
          <h2>계산 예시로 결과를 확인해 봐요</h2>
          <table>
            <thead>
              <tr><th>상황</th><th>인정 월세</th><th>공제율</th><th>세액공제액</th></tr>
            </thead>
            <tbody>
              <tr><td>총급여 4,800만원, 월 50만원 × 12개월</td><td>600만원</td><td>17%</td><td>1,020,000원</td></tr>
              <tr><td>총급여 4,800만원, 7월 입주 월 70만원 × 6개월</td><td>420만원</td><td>17%</td><td>714,000원</td></tr>
              <tr><td>총급여 5,500만원, 월 70만원 × 12개월 (840만원)</td><td>840만원</td><td>17%</td><td>1,428,000원</td></tr>
              <tr><td>총급여 5,600만원, 월 70만원 × 12개월 (840만원)</td><td>840만원</td><td>15%</td><td>1,260,000원</td></tr>
              <tr><td>총급여 7,000만원, 월 100만원 × 12개월 (1,200만원)</td><td>1,000만원 (한도)</td><td>15%</td><td>1,500,000원</td></tr>
            </tbody>
          </table>
          <p>
            총급여가 5,500만원에서 100만원만 넘어가도 같은 월세에서 공제액이 168,000원 줄어요. 문턱 근처라면 급여 수준을 꼭 확인해 보세요.
          </p>
          <h2>공제 요건 한눈에 보기</h2>
          <table>
            <thead>
              <tr><th>항목</th><th>기준</th></tr>
            </thead>
            <tbody>
              <tr><td>소득</td><td>총급여 8,000만원 이하 (종합소득금액이 7,000만원을 넘으면 제외)</td></tr>
              <tr><td>세대</td><td>과세기간 종료일(12월 31일) 현재 무주택 세대의 세대주. 세대주가 주택 관련 공제를 받지 않으면 세대원도 가능</td></tr>
              <tr><td>주택</td><td>전용 85㎡ 이하 또는 기준시가 4억원 이하. 기본공제 대상 자녀·손자녀가 3명 이상이면 100㎡ 이하도 가능. 주거용 오피스텔·고시원 포함</td></tr>
              <tr><td>계약</td><td>본인 또는 기본공제 대상자 명의 임대차계약, 계약서 주소와 주민등록 주소 일치</td></tr>
              <tr><td>한도</td><td>월세액 연 1,000만원 (세대주·배우자 합산)</td></tr>
            </tbody>
          </table>
          <h2>계산기를 쓸 때 알아 둘 점</h2>
          <ul>
            <li>결과는 참고용이에요. 공제액은 내가 낼 산출세액 안에서만 적용돼요.</li>
            <li>세액공제라 월세 합계가 아니라 곱한 금액만큼 세금이 줄어요.</li>
            <li>월세는 계좌이체 영수증처럼 지급한 증빙이 있어야 해요. 현금으로 낸 월세는 증빙이 어려워요.</li>
            <li>같은 연말정산 시즌에 <Link href="/tools/card-deduction">카드 소득공제</Link>와 <Link href="/tools/donation-deduction">기부금 세액공제</Link>, <Link href="/tools/medical-expense">의료비 세액공제</Link>, <Link href="/tools/pension-tax-credit">연금저축·IRP 세액공제</Link>도 함께 계산해 보세요.</li>
          </ul>
          <h2>자주 묻는 질문</h2>
          <h3>집주인 동의가 있어야 하나요?</h3>
          <p>집주인 동의는 공제 요건에 들어 있지 않아요. 임대차계약서 사본과 월세 지급 증빙이 필요해요.</p>
          <h3>반전세로 보증금 대출도 받았는데 둘 다 받을 수 있나요?</h3>
          <p>총급여 8,000만원 이하라면 주택임차차입금 원리금 상환액 소득공제와 월세 세액공제를 모두 적용받을 수 있다고 국세청이 안내해요. 자세한 조건은 <Link href="/posts/housing-subscription-lease-loan-deduction-2026">주택청약·전세대출 공제 글</Link>을 참고하세요.</p>
          <h3>부부가 각각 월세를 냈으면 한도가 2,000만원인가요?</h3>
          <p>아니에요. 세대주와 배우자의 월세액은 합산해 연 1,000만원까지만 인정돼요.</p>
          <h3>총급여가 8,000만원을 조금 넘는데 방법이 없나요?</h3>
          <p>총급여가 8,000만원을 넘으면 이 공제는 받을 수 없어요. 대신 다른 공제를 챙겨 보세요.</p>
          <h2>근거 자료</h2>
          <ul>
            <li><a href="https://www.law.go.kr/법령/조세특례제한법/제95조의2" target="_blank" rel="noopener noreferrer">조세특례제한법 제95조의2</a> — 월세액에 대한 세액공제</li>
            <li><a href="https://www.law.go.kr/법령/조세특례제한법시행령/제95조" target="_blank" rel="noopener noreferrer">조세특례제한법 시행령 제95조</a> — 대상 세대·주택</li>
            <li><a href="https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?cntntsId=239025&amp;mi=40634" target="_blank" rel="noopener noreferrer">국세청 월세액 세액공제 안내</a></li>
          </ul>
        </article>
      </div>
      <JsonLd data={[breadcrumbLd, appLd]} />
    </>
  );
}
