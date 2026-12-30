import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { BrokerFeeCalculator } from "@/components/tools/BrokerFeeCalculator";
import { SITE } from "@/lib/site";

const path = "/tools/broker-fee";
const title = "부동산 중개수수료 계산기 — 매매·전세·월세 법정 상한 계산";
const description =
  "매매·전세·월세 금액을 넣으면 법정 상한요율과 한도액을 적용한 중개수수료를 바로 계산해요. 월세 환산 방식과 부가세까지 한 번에 확인하세요.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: "website", url: `${SITE.url}${path}`, title, description, locale: "ko_KR" },
  twitter: { card: "summary", title, description },
};

const FAQ_ITEMS = [
  ["중개수수료는 꼭 상한까지 내야 하나요?", "아니에요. 법정 요율은 '이 금액을 넘으면 안 된다'는 상한이에요. 상한 안에서 중개사와 협의해 깎을 수 있어요."],
  ["월세는 어떻게 거래금액으로 바꾸나요?", "보증금 + 월세 × 100이에요. 이 값이 5,000만 원 미만이면 월세에 100 대신 70을 곱해요."],
  ["부가세는 따로 내나요?", "중개사가 일반과세자라면 중개보수에 부가세 10%를 더해 받을 수 있어요. 간이과세자는 받지 않는 경우가 많으니 계약 전에 물어보세요."],
  ["수수료는 언제 내나요?", "보통 거래 대금 지급이 끝나고 거래가 마무리될 때 내요. 계약만 하고 해제되면 지급 시점과 조건을 중개 계약서에서 확인해요."],
];export default function BrokerFeePage() {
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
      { "@type": "ListItem", position: 3, name: "부동산 중개수수료 계산기", item: url },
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
            <span aria-current="page">부동산 중개수수료 계산기</span>
          </nav>
          <p className="eyebrow">2026년 · 이사 전 꼭 확인</p>
          <h1 className="tool-hero__title">{title}</h1>
          <p className="tool-hero__desc">{description}</p>
        </div>
      </section>

      <div className="wrap tool-wrap">
        <BrokerFeeCalculator />
        <AdSlot slot="inArticleTop" label="계산기 아래 광고" />
        <article className="tool-doc prose">
          <h2>계산 공식</h2>
          <ul>
            <li>중개보수 = 거래금액 × 상한요율 (한도액이 있으면 그 이하)</li>
            <li>월세 환산: 보증금 + 월세 × 100 (5,000만 원 미만이면 월세 × 70)</li>
            <li>부가세는 중개사가 일반과세자일 때 보수에 10%를 더해요.</li>
          </ul>
          <h2>매매 상한요율 (주택)</h2>
          <table>
            <thead><tr><th>거래금액</th><th>상한요율</th><th>한도액</th></tr></thead>
            <tbody>
              <tr><td>5,000만 원 미만</td><td>0.6%</td><td>25만 원</td></tr>
              <tr><td>5,000만 원 이상 2억 원 미만</td><td>0.5%</td><td>80만 원</td></tr>
              <tr><td>2억 원 이상 9억 원 미만</td><td>0.4%</td><td>없음</td></tr>
              <tr><td>9억 원 이상 12억 원 미만</td><td>0.5%</td><td>없음</td></tr>
              <tr><td>12억 원 이상 15억 원 미만</td><td>0.6%</td><td>없음</td></tr>
              <tr><td>15억 원 이상</td><td>0.7%</td><td>없음</td></tr>
            </tbody>
          </table>
          <h2>임대차(전세·월세) 상한요율 (주택)</h2>
          <table>
            <thead><tr><th>거래금액</th><th>상한요율</th><th>한도액</th></tr></thead>
            <tbody>
              <tr><td>5,000만 원 미만</td><td>0.5%</td><td>20만 원</td></tr>
              <tr><td>5,000만 원 이상 1억 원 미만</td><td>0.4%</td><td>30만 원</td></tr>
              <tr><td>1억 원 이상 6억 원 미만</td><td>0.3%</td><td>없음</td></tr>
              <tr><td>6억 원 이상 12억 원 미만</td><td>0.4%</td><td>없음</td></tr>
              <tr><td>12억 원 이상 15억 원 미만</td><td>0.5%</td><td>없음</td></tr>
              <tr><td>15억 원 이상</td><td>0.6%</td><td>없음</td></tr>
            </tbody>
          </table>
          <h2>계산 예시 1: 5억 원 아파트 매매</h2>
          <p>
            2억 원 이상 9억 원 미만 구간이라 상한요율 0.4%예요. 500,000,000 × 0.4% = 2,000,000원이 상한이에요.
            중개사가 일반과세자라면 부가세 200,000원이 더해져 2,200,000원까지 청구할 수 있어요.
          </p>
          <h2>계산 예시 2: 보증금 3,000만 원, 월세 80만 원</h2>
          <p>
            30,000,000 + 800,000 × 100 = 110,000,000원이라 5,000만 원 이상이에요. 그래서 월세에 100을 곱한 값을 써요.
            1억 원 이상 6억 원 미만 구간이라 상한요율 0.3%, 110,000,000 × 0.3% = 330,000원이에요.
          </p>
          <p>
            보증금 500만 원, 월세 30만 원이면 5,000,000 + 300,000 × 100 = 35,000,000원으로 5,000만 원 미만이에요.
            이때는 5,000,000 + 300,000 × 70 = 26,000,000원으로 환산하고, 0.5%인 130,000원이 나와요(한도 20만 원 이내).
          </p>
          <h2>계산기를 쓸 때 알아 둘 점</h2>
          <ul>
            <li>주택 기준 상한요율이에요. 오피스텔·상가·토지 등은 요율이 달라요.</li>
            <li>실제 요율표는 시·도 조례로 정하고, 위 표는 일반적인 주택 기준이에요. 계약 전에 해당 지자체 조례를 확인해요.</li>
            <li>상한 안에서 협의할 수 있고, 중개 사고로 인한 손해는 별도로 책임을 물을 수 있어요.</li>
            <li>수수료를 받을 땐 중개 계약서와 영수증을 꼭 챙겨요.</li>
          </ul>          <h2>자주 묻는 질문</h2>
          {FAQ_ITEMS.map(([q, a]) => (
            <div key={q}>
              <h3>{q}</h3>
              <p>{a}</p>
            </div>
          ))}
          <h2>근거 자료</h2>
          <ul>
            <li><a href="https://www.law.go.kr/법령/공인중개사법/제32조" target="_blank" rel="noopener noreferrer">공인중개사법 제32조</a> — 중개보수</li>
            <li><a href="https://www.law.go.kr/법령/공인중개사법시행규칙/제20조" target="_blank" rel="noopener noreferrer">공인중개사법 시행규칙 제20조</a> — 중개보수 및 실비의 한도</li>
            <li><Link href="/tools/acquisition-tax">취득세 계산기</Link> · <Link href="/tools/gift-tax">증여세 계산기</Link> · <Link href="/tools/vat">부가가치세 계산기</Link> · <Link href="/tools/net-pay">월급 실수령액 계산기</Link></li>
          </ul>
                  <p>부동산을 팔 계획이라면 <Link href="/tools/capital-gains-tax">양도소득세 계산기</Link>에서 양도차익과 세금을 단계별로 어림해 볼 수 있어요.</p>
        </article>
      </div>
      <JsonLd data={[breadcrumbLd, appLd, faqLd]} />
    </>
  );
}

