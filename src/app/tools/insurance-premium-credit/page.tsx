import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { InsurancePremiumCreditCalculator } from "@/components/tools/InsurancePremiumCreditCalculator";
import { SITE } from "@/lib/site";

const path = "/tools/insurance-premium-credit";
const title = "2026 연말정산 보험료 세액공제 계산기 — 보장성보험 연 100만원 12%·장애인전용 15%";
const description =
  "올해 낸 보장성보험료와 장애인전용 보장성보험료를 넣으면 한도 100만원, 공제율 12%·15%를 적용한 세액공제와 지방소득세, 한도까지 남은 금액을 계산해 줘요.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: "website", url: `${SITE.url}${path}`, title, description, locale: "ko_KR" },
  twitter: { card: "summary", title, description },
};

export default function InsurancePremiumCreditToolPage() {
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
      { "@type": "ListItem", position: 3, name: "보험료 세액공제 계산기", item: url },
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
            <span aria-current="page">보험료 세액공제 계산기</span>
          </nav>
          <p className="eyebrow">2026년 귀속 · 연말정산 도구</p>
          <h1 className="tool-hero__title">{title}</h1>
          <p className="tool-hero__desc">{description}</p>
        </div>
      </section>

      <div className="wrap tool-wrap">
        <InsurancePremiumCreditCalculator />
        <AdSlot slot="inArticleTop" label="계산기 아래 광고" />
        <article className="tool-doc prose">
          <h2>보험료 세액공제는 이렇게 계산해요</h2>
          <ol className="tool-steps">
            <li>올해(1월 1일~12월 31일) 낸 보험료 중 만기에 돌려받는 돈이 낸 보험료를 넘지 않는 보험(보장성보험)만 골라 더해요.</li>
            <li>피보험자가 본인이거나 나이·소득 요건을 채운 기본공제 대상 가족인 보험만 넣어요.</li>
            <li>일반 보장성보험료는 연 100만원까지만 인정하고, 그 12%가 소득세에서 바로 빠져요. 최대 12만원이에요.</li>
            <li>장애인전용 보장성보험료는 일반 보험과 별도로 연 100만원까지 인정하고 15%를 공제해요. 최대 15만원이에요.</li>
            <li>공제받은 소득세의 10%만큼 지방소득세도 줄어요. 일반 한도를 다 채우면 13만 2,000원, 두 종류를 다 채우면 29만 7,000원이에요.</li>
          </ol>
          <p>
            소득공제처럼 과세표준을 줄이는 방식이 아니라 계산된 세금에서 곧바로 빼는 세액공제라서, 세율이 다른 사람도 같은 보험료면 공제액이 같아요. 다만 공제액은 내 산출세액을 넘을 수 없어요.
          </p>
          <h2>납입액별 계산 예시</h2>
          <table>
            <thead>
              <tr><th>올해 낸 보험료</th><th>인정 금액</th><th>소득세 공제</th><th>지방소득세 포함</th></tr>
            </thead>
            <tbody>
              <tr><td>일반 60만원</td><td>60만원</td><td>72,000원</td><td>79,200원</td></tr>
              <tr><td>일반 80만원</td><td>80만원</td><td>96,000원</td><td>105,600원</td></tr>
              <tr><td>일반 100만원</td><td>100만원</td><td>120,000원</td><td>132,000원</td></tr>
              <tr><td>일반 150만원</td><td>100만원 (50만원은 한도 초과)</td><td>120,000원</td><td>132,000원</td></tr>
              <tr><td>장애인전용 60만원</td><td>60만원</td><td>90,000원</td><td>99,000원</td></tr>
              <tr><td>장애인전용 100만원</td><td>100만원</td><td>150,000원</td><td>165,000원</td></tr>
              <tr><td>일반 100만원 + 장애인전용 100만원</td><td>각각 100만원</td><td>270,000원</td><td>297,000원</td></tr>
              <tr><td>일반 150만원 + 장애인전용 50만원</td><td>일반 100만원 + 장애인전용 50만원</td><td>195,000원</td><td>214,500원</td></tr>
            </tbody>
          </table>
          <p>
            표 값은 계산기와 같은 식(인정 금액 × 공제율, 원 미만 버림)으로 맞춰 봤어요. 한도를 넘게 낸 보험료는 공제를 더 늘려 주지 않으니, 12월에 보험료를 몰아 내기 전에 올해 낸 금액을 먼저 확인하세요.
          </p>
          <h2>어떤 보험료가 들어가나요?</h2>
          <table>
            <thead>
              <tr><th>보험·납입 종류</th><th>보험료 세액공제</th><th>메모</th></tr>
            </thead>
            <tbody>
              <tr><td>종신·정기·암·건강·상해보험 (보장성)</td><td>대상</td><td>만기 환급금이 낸 보험료를 넘지 않아야 해요.</td></tr>
              <tr><td>실손의료보험, 자동차보험, 화재보험 같은 가계 손해보험</td><td>대상</td><td>실손보험금을 받았다면 의료비 공제에서 그만큼 빼요.</td></tr>
              <tr><td>저축성보험, 연금보험</td><td>대상 아님</td><td>저축성은 이 공제가 아니에요. 연금계좌는 <Link href="/tools/pension-tax-credit">연금저축·IRP 세액공제</Link>로 따로 봐요.</td></tr>
              <tr><td>임차보증금 반환보증 보증료</td><td>대상 (보증 대상 보증금 3억원 이하)</td><td>시행령에서 정한 보험·보증이에요.</td></tr>
              <tr><td>월급에서 빠지는 건강·고용·노인장기요양보험료</td><td>이 공제 아님</td><td>회사가 처리하는 별도 소득공제예요.</td></tr>
              <tr><td>피보험자가 소득 요건을 넘은 가족</td><td>대상 아님</td><td>기본공제 대상자가 아니면 그 가족의 보험료는 빠져요.</td></tr>
            </tbody>
          </table>
          <h2>계산기를 쓸 때 알아 둘 점</h2>
          <ul>
            <li>이 계산기는 보험료 세액공제만 계산해요. 의료비·교육비·기부금·월세는 각각 <Link href="/tools/medical-expense">의료비</Link>, <Link href="/tools/education-tax-credit">교육비</Link>, <Link href="/tools/donation-deduction">기부금</Link>, <Link href="/tools/rent-tax-credit">월세</Link> 계산기에서 따로 봐요.</li>
            <li>특별세액공제를 하나라도 신청하면 표준세액공제 13만원은 받지 않아요. 보험료만 12만원이 나온다면 표준세액공제가 더 클 수 있어서 다른 공제와 합쳐 비교해 보세요.</li>
            <li>가족 보험은 피보험자가 기본공제 대상자여야 해요. 누구를 올릴 수 있는지는 <Link href="/tools/dependent-deduction">인적공제 계산기</Link>와 <Link href="/posts/dependent-deduction-2026">부양가족 공제 조건 정리</Link>에서 확인해요.</li>
            <li>계약자와 피보험자가 모두 본인이나 기본공제 대상자여야 하는지, 맞벌이 부부의 명의는 어떻게 되는지 등 세부 요건은 국세청 안내로 한 번 더 확인해 주세요.</li>
            <li>납입일 기준이라 2027년 1월에 빠져나가는 보험료는 올해 연말정산에 들어가지 않아요.</li>
            <li>놓치기 쉬운 다른 항목은 <Link href="/posts/year-end-tax-missed-deductions-2026">연말정산 놓친 공제 체크리스트</Link>에 모았어요.</li>
          </ul>
          <h2>자주 묻는 질문</h2>
          <h3>보험료를 100만원 내면 100만원을 돌려받나요?</h3>
          <p>아니에요. 100만원은 공제 대상으로 인정하는 한도이고, 실제로 줄어드는 세금은 그 12%인 12만원이에요. 지방소득세까지 합쳐도 13만 2,000원이에요.</p>
          <h3>장애인전용 보험은 일반 보험과 한도를 같이 쓰나요?</h3>
          <p>따로 써요. 조문이 보험료 종류별로 각각 연 100만원을 넘는 부분을 없는 것으로 본다고 정해 두었어요. 그래서 두 종류를 모두 채우면 12만원과 15만원을 더한 27만원이에요.</p>
          <h3>실손보험과 자동차보험도 들어가나요?</h3>
          <p>만기에 돌려받는 돈이 낸 보험료를 넘지 않는 보장성보험이면 들어가요. 증권이나 간소화 자료에서 공제 대상으로 표시됐는지 확인해 주세요. 실손보험금을 받았다면 의료비 공제에서는 그 금액을 빼야 해요.</p>
          <h3>보험료를 더 내서 한도를 채우는 게 이득인가요?</h3>
          <p>한도를 채워도 돌려받는 돈은 최대 12만원이에요. 필요 없는 보험을 공제 때문에 새로 드는 것은 낸 돈이 더 크니 권하지 않아요. 이미 가입한 보험의 올해 납입액이 얼마인지 확인하는 용도로 쓰는 게 좋아요.</p>
          <h2>근거 자료</h2>
          <ul>
            <li><a href="https://www.law.go.kr/법령/소득세법/제59조의4" target="_blank" rel="noopener noreferrer">소득세법 제59조의4 제1항</a> — 보험료 세액공제 12%(장애인전용 15%), 종류별 연 100만원 한도</li>
            <li><a href="https://www.law.go.kr/법령/소득세법시행령/제118조의4" target="_blank" rel="noopener noreferrer">소득세법 시행령 제118조의4</a> — 공제 대상 보험료의 범위와 장애인전용 보험 요건</li>
            <li><a href="https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?cntntsId=7874&mi=2304" target="_blank" rel="noopener noreferrer">국세청 연말정산 종합 안내</a> — 보험료 세액공제 한도·공제율 표</li>
          </ul>
        </article>
      </div>
      <JsonLd data={[breadcrumbLd, appLd]} />
    </>
  );
}