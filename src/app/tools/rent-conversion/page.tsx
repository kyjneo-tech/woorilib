import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { RentConversionCalculator } from "@/components/tools/RentConversionCalculator";
import { SITE } from "@/lib/site";

const path = "/tools/rent-conversion";
const title = "전월세 전환율 계산기 — 전세를 월세로, 월세를 전세로 바꿔 계산";
const description = "전세금과 보증금, 기준금리를 넣으면 법정 상한 전환율(기준금리+2%p, 최대 연 10%)로 월세나 전세금을 계산해요. 전세→월세, 월세→전세를 모두 지원해요.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: "website", url: `${SITE.url}${path}`, title, description, locale: "ko_KR" },
  twitter: { card: "summary", title, description },
};

const FAQ_ITEMS = [
  ["전월세 전환율은 어떻게 정해지나요?", "주택임대차보호법 시행령에 따라 연 10%와 한국은행 기준금리에 2%p를 더한 값 중 낮은 쪽이 상한이에요. 기준금리가 2.5%면 상한은 4.5%예요."],
  ["이 상한은 언제 적용되나요?", "계약 기간 중에 보증금의 일부를 월세로 바꾸는 경우처럼 월차임 전환에 적용돼요. 새로 맺는 계약의 시세 월세에는 강제되지 않아요."],
  ["월세를 전세로 바꾸는 식은 뭔가요?", "전세금 = 보증금 + 월세 × 12 ÷ 전환율이에요. 월세 100만 원은 연 1,200만 원이고, 전환율 4.5%면 약 2억 6,667만 원이 보증금에 더해져요."],
  ["전환율을 높게 받으면 어떻게 되나요?", "상한을 넘긴 부분은 효력이 없고, 이미 낸 초과분은 돌려받을 수 있어요. 계약 전에 상한을 한 번 계산해 보는 게 좋아요."],
];
export default function RentConversionPage() {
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
      { "@type": "ListItem", position: 3, name: "전월세 전환율 계산기", item: url },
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
            <span aria-current="page">전월세 전환율 계산기</span>
          </nav>
          <p className="eyebrow">전세와 월세를 법정 전환율로 바꿔 보기</p>
          <h1 className="tool-hero__title">{title}</h1>
          <p className="tool-hero__desc">{description}</p>
        </div>
      </section>

      <div className="wrap tool-wrap">
        <RentConversionCalculator />
        <AdSlot slot="inArticleTop" label="계산기 아래 광고" />
        <article className="tool-doc prose">
          <h2>계산 순서</h2>
          <ol>
            <li>법정 상한 전환율 = min(연 10%, 기준금리 + 2%p)</li>
            <li>전세 → 월세: 월세 = (전세금 − 남길 보증금) × 전환율 ÷ 12</li>
            <li>월세 → 전세: 전세금 = 보증금 + 월세 × 12 ÷ 전환율</li>
          </ol>
          <h2>계산 예시 1: 전세 3억 원, 보증금 5천만 원만 남기기 (기준금리 2.5%)</h2>
          <p>
            상한 전환율은 2.5 + 2 = 4.5%예요. 월세로 바꾸는 금액은 2억 5천만 원이라
            250,000,000 × 4.5% ÷ 12 = 937,500원이 월세 상한이에요.
          </p>
          <h2>계산 예시 2: 보증금 3천만 원에 월세 100만 원을 전세로 (전환율 4.5%)</h2>
          <p>
            월세 연 1,200만 원을 4.5%로 나누면 약 2억 6,667만 원이에요.
            보증금 3천만 원을 더하면 전세금은 약 2억 9,667만 원이에요.
          </p>
          <h2>계산기를 쓸 때 알아 둘 점</h2>
          <ul>
            <li>기준금리는 직접 입력해요. 계약 시점의 한국은행 발표 값을 확인해서 넣어요.</li>
            <li>관리비, 전세대출 이자, 세액공제 효과, 확정일자 같은 비용은 비교에 넣지 않았어요.</li>
            <li>월세와 전세대출 이자를 비교할 때는 대출 금리로 직접 계산해 보면 더 정확해요.</li>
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
            <li><a href="https://www.law.go.kr/법령/주택임대차보호법/제7조의2" target="_blank" rel="noopener noreferrer">주택임대차보호법 제7조의2</a> — 월차임 전환 시 산정률 제한</li>
            <li><a href="https://www.law.go.kr/법령/주택임대차보호법시행령/제9조" target="_blank" rel="noopener noreferrer">주택임대차보호법 시행령 제9조</a> — 연 10%, 기준금리 + 2%p</li>
            <li><Link href="/tools/acquisition-tax">취득세 계산기</Link> · <Link href="/tools/broker-fee">중개수수료 계산기</Link></li>
          </ul>
        </article>
      </div>
      <JsonLd data={[breadcrumbLd, appLd, faqLd]} />
    </>
  );
}

