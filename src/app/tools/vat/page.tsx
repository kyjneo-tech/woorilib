import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { VatCalculator } from "@/components/tools/VatCalculator";
import { SITE } from "@/lib/site";

const path = "/tools/vat";
const title = "부가가치세 계산기 — 공급가액·합계금액 역산, 간이과세자 납부세액";
const description =
  "공급가액에 붙는 부가세 10%를 바로 계산하고, 영수증 합계금액에서 부가세를 거꾸로 뽑아 보세요. 간이과세자는 업종별 부가가치율로 1년 납부세액과 4,800만 원 면제 여부까지 확인해요.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: "website", url: `${SITE.url}${path}`, title, description, locale: "ko_KR" },
  twitter: { card: "summary", title, description },
};

const FAQ_ITEMS = [
  ["합계금액에서 부가세를 구할 때 왜 11로 나누나요?", "합계금액은 공급가액의 1.1배(공급가액 + 10%)예요. 그래서 합계금액을 11로 나누면 부가세이고, 1.1로 나누면 공급가액이에요."],
  ["간이과세자는 부가세를 10% 다 내나요?", "아니에요. 공급대가에 업종별 부가가치율(15~40%)을 곱한 뒤 10%를 곱해요. 소매업·음식점이면 실제 부담은 공급대가의 1.5% 수준이에요."],
  ["연 4,800만 원 미만이면 세금을 안 내도 되나요?", "간이과세자의 1년 공급대가가 4,800만 원 미만이면 납부의무가 면제돼요. 다만 신고는 해야 하고, 매입세액공제는 받을 수 없어요."],
];
export default function VatPage() {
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
      { "@type": "ListItem", position: 3, name: "부가가치세 계산기", item: url },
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
            <span aria-current="page">부가가치세 계산기</span>
          </nav>
          <p className="eyebrow">2026년 · 1월 부가세 신고 준비</p>
          <h1 className="tool-hero__title">{title}</h1>
          <p className="tool-hero__desc">{description}</p>
        </div>
      </section>

      <div className="wrap tool-wrap">
        <VatCalculator />
        <AdSlot slot="inArticleTop" label="계산기 아래 광고" />
        <article className="tool-doc prose">
          <h2>계산 공식</h2>
          <ul>
            <li>부가세 = 공급가액 × 10%</li>
            <li>합계금액 = 공급가액 × 1.1</li>
            <li>합계금액에서 역산: 공급가액 = 합계금액 ÷ 1.1, 부가세 = 합계금액 ÷ 11</li>
            <li>간이과세자 납부세액 = 공급대가 × 업종별 부가가치율 × 10% − 매입세금계산서 공급대가 × 0.5%</li>
          </ul>
          <h2>간이과세자 업종별 부가가치율</h2>
          <table>
            <thead>
              <tr><th>업종</th><th>부가가치율</th><th>매출의 실제 세부담</th></tr>
            </thead>
            <tbody>
              <tr><td>소매업, 음식점업</td><td>15%</td><td>1.5%</td></tr>
              <tr><td>제조업, 농림어업, 소화물 전문 운송업</td><td>20%</td><td>2.0%</td></tr>
              <tr><td>숙박업</td><td>25%</td><td>2.5%</td></tr>
              <tr><td>건설업, 운수·창고·통신업</td><td>30%</td><td>3.0%</td></tr>
              <tr><td>그 밖의 서비스업(금융·보험 포함)</td><td>40%</td><td>4.0%</td></tr>
            </tbody>
          </table>
          <h2>계산 예시 1: 공급가액 100만 원짜리 일</h2>
          <p>
            공급가액이 1,000,000원이면 부가세는 100,000원, 손님이 내는 합계금액은 1,100,000원이에요.
            반대로 영수증 합계가 1,100,000원이면 11로 나눠 부가세 100,000원, 공급가액 1,000,000원이 나와요.
          </p>
          <h2>계산 예시 2: 음식점 간이과세자</h2>
          <p>
            1년 공급대가가 6,000만 원, 세금계산서를 받은 매입(공급대가)이 1,000만 원인 음식점이에요.
            매출세액은 6,000만 원 × 15% × 10% = 900,000원이고, 매입세액공제는 1,000만 원 × 0.5% = 50,000원이라
            납부세액은 850,000원이에요. 공급대가가 4,800만 원 이상이라 면제 대상은 아니에요.
          </p>
          <p>
            같은 가게의 공급대가가 4,000만 원이었다면 4,000만 원 × 15% × 10% = 600,000원이 계산되지만
            4,800만 원 미만이라 납부의무가 면제돼 0원이에요. 단, 이 경우에도 신고는 해야 해요.
          </p>
          <h2>계산기를 쓸 때 알아 둘 점</h2>
          <ul>
            <li>일반과세자의 실제 납부세액은 &quot;매출세액 − 매입세액&quot;이에요. 앞의 두 탭은 거래 한 건의 부가세를 구하는 용도예요.</li>
            <li>간이과세 기준(연 공급대가)과 면제 기준, 부가가치율은 법령 개정으로 바뀔 수 있어서 신고 전에 국세청 안내를 확인해요.</li>
            <li>예정고지·전자신고세액공제·의제매입세액공제·가산세는 반영하지 않은 어림값이에요.</li>
            <li>개인 일반과세자는 보통 1월과 7월, 간이과세자는 1월에 1년치를 신고해요.</li>
          </ul>
          <h2>자주 묻는 질문</h2>
          {FAQ_ITEMS.map(([q, a]) => (
            <div key={q}>
              <h3>{q}</h3>
              <p>{a}</p>
            </div>
          ))}
          <h2>근거 자료</h2>
          <ul>
            <li><a href="https://www.law.go.kr/법령/부가가치세법/제30조" target="_blank" rel="noopener noreferrer">부가가치세법 제30조</a> — 세율 10%</li>
            <li><a href="https://www.law.go.kr/법령/부가가치세법/제63조" target="_blank" rel="noopener noreferrer">부가가치세법 제63조</a> — 간이과세자 납부세액</li>
            <li><a href="https://www.law.go.kr/법령/부가가치세법/제69조" target="_blank" rel="noopener noreferrer">부가가치세법 제69조</a> — 납부의무 면제</li>
            <li><a href="https://www.nts.go.kr" target="_blank" rel="noopener noreferrer">국세청</a> — 홈택스 신고 안내</li>
            <li><Link href="/tools/income-tax">종합소득세 계산기</Link> · <Link href="/tools/freelancer-3-3">프리랜서 3.3% 계산기</Link></li>
          </ul>
        </article>
      </div>
      <JsonLd data={[breadcrumbLd, appLd, faqLd]} />
    </>
  );
}
