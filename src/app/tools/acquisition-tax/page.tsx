import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { AcquisitionTaxCalculator } from "@/components/tools/AcquisitionTaxCalculator";
import { SITE } from "@/lib/site";

const path = "/tools/acquisition-tax";
const title = "취득세 계산기 2026, 주택 매매가별 취득세율·지방교육세·농특세 합계";
const description = "1주택자가 6억 원 이하 집을 사면 취득세 1%에 지방교육세 0.1%, 합쳐 1.1%예요. 6억·9억 구간 세율, 85㎡ 초과 농특세, 다주택 중과까지 매매가를 넣어 바로 계산하고 예시와 흔한 실수를 정리했어요.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: "website", url: `${SITE.url}${path}`, title, description, locale: "ko_KR" },
  twitter: { card: "summary", title, description },
};

const FAQ_ITEMS = [
  ["취득세는 언제까지 내나요?", "취득일(잔금 지급일 또는 등기일 중 빠른 날)부터 60일 안에 신고하고 납부해요. 늦으면 가산세가 붙어요."],
  ["6억~9억 구간 세율은 어떻게 계산하나요?", "취득가액(억 원)에 2를 곱하고 3으로 나눈 뒤 3을 빼서 퍼센트로 써요. 예를 들어 7.5억이면 7.5×2÷3−3 = 2%예요."],
  ["85㎡ 초과면 왜 세금이 더 나오나요?", "국민주택 규모(85㎡) 이하 주택은 농어촌특별세가 면제돼요. 초과하면 취득가액의 0.2%가 붙어요."],
  ["다주택자는 얼마나 늘어나나요?", "조정대상지역 2주택째와 비조정지역 3주택째는 8%, 조정대상지역 3주택째 이상과 비조정지역 4주택째 이상은 12%로 중과돼요. 일시적 2주택 등 예외가 있어서 취득 전에 꼭 확인해요."],
];export default function AcquisitionTaxPage() {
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
      { "@type": "ListItem", position: 3, name: "취득세 계산기", item: url },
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
            <span aria-current="page">취득세 계산기</span>
          </nav>
          <p className="eyebrow">2026년 · 집 살 때 드는 세금 미리 점검</p>
          <h1 className="tool-hero__title">{title}</h1>
          <p className="tool-hero__desc">{description}</p>
        </div>
      </section>

      <div className="wrap tool-wrap">
        <AcquisitionTaxCalculator />
        <AdSlot slot="inArticleTop" label="계산기 아래 광고" />
        <article className="tool-doc prose">
          <h2>한 줄 답: 1주택자는 6억 이하 1.1%, 9억 초과 3.3%(85㎡ 초과면 +0.2%)</h2>
          <p>취득세에 지방교육세(취득세율의 10%)가 붙어서 실제로 내는 비율은 취득세율보다 조금 커요. 85㎡를 넘는 집은 농어촌특별세 0.2%가 더 붙어요. 아래 표는 이 페이지의 계산 방식 그대로 합친 비율이에요.</p>
          <table>
            <thead>
              <tr><th>내 상황 (1주택자)</th><th>실제로 내는 비율</th><th>예시</th></tr>
            </thead>
            <tbody>
              <tr><td>6억 원 이하, 85㎡ 이하</td><td>1.1%</td><td>5억 원이면 550만 원</td></tr>
              <tr><td>6억 원 이하, 85㎡ 초과</td><td>1.3%</td><td>5억 원이면 650만 원</td></tr>
              <tr><td>9억 원 초과, 85㎡ 이하</td><td>3.3%</td><td>10억 원이면 3,300만 원</td></tr>
              <tr><td>9억 원 초과, 85㎡ 초과</td><td>3.5%</td><td>10억 원이면 3,500만 원</td></tr>
              <tr><td>6억 초과 9억 이하</td><td>구간 세율 1~3%에 0.1~0.3%p 더</td><td>아래 예시 2 참고</td></tr>
            </tbody>
          </table>
          <h2>많이 하는 실수 3가지</h2>
          <ul>
            <li>취득세만 계산해요. 지방교육세와 농어촌특별세까지 더해야 실제 납부액이 나와요.</li>
            <li>6억~9억 집을 2%로 어림해요. 가격에 따라 1~3% 사이에서 달라져서 매매가를 정확히 넣어야 해요.</li>
            <li>신고 기한을 놓쳐요. 취득일부터 60일 안에 신고·납부하지 않으면 가산세가 붙어요.</li>
          </ul>
          <h2>계산 순서</h2>
          <ol>
            <li>보유 주택 수와 취득가액으로 취득세율을 정해요.</li>
            <li>취득세 = 취득가액 × 취득세율</li>
            <li>지방교육세 = 취득세율의 10% (일반 주택 기준, 중과는 0.4%)</li>
            <li>농어촌특별세 = 85㎡ 초과일 때 취득가액의 0.2% (중과는 8%일 때 0.6%, 12%일 때 1.0%)</li>
          </ol>
          <h2>주택 유상취득 세율표</h2>
          <table>
            <thead>
              <tr><th>취득가액</th><th>취득세율</th></tr>
            </thead>
            <tbody>
              <tr><td>6억 원 이하</td><td>1%</td></tr>
              <tr><td>6억 초과 ~ 9억 이하</td><td>(취득가액 × 2 ÷ 3억 − 3)%, 1~3% 사이</td></tr>
              <tr><td>9억 원 초과</td><td>3%</td></tr>
              <tr><td>조정대상지역 2주택째 · 비조정지역 3주택째</td><td>8%</td></tr>
              <tr><td>조정 3주택째 이상 · 비조정 4주택째 이상</td><td>12%</td></tr>
            </tbody>
          </table>
          <h2>계산 예시 1: 5억 원 아파트(85㎡ 이하), 1주택자</h2>
          <p>
            취득세는 5억 원 × 1% = 500만 원, 지방교육세는 500만 원의 10%인 50만 원이에요.
            85㎡ 이하라 농어촌특별세는 없어서 합계 550만 원이에요.
          </p>
          <h2>계산 예시 2: 8억 원 아파트(85㎡ 초과), 1주택자</h2>
          <p>
            세율은 8억 × 2 ÷ 3억 − 3 = 약 2.33%예요. 취득세 약 1,866만 원, 지방교육세 약 186만 원,
            농어촌특별세 0.2%인 160만 원을 더하면 합계 약 2,213만 원이에요.
          </p>
          <h2>계산기를 쓸 때 알아 둘 점</h2>
          <ul>
            <li>생애최초 주택 구입 감면, 증여·상속 취득, 법인 취득은 세율이 달라서 반영하지 않았어요.</li>
            <li>일시적 2주택, 중과 예외 규정은 요건이 까다로워 전문가 확인이 필요해요.</li>
            <li>취득일(잔금일 또는 등기일 중 빠른 날)부터 60일 안에 신고·납부해야 해요.</li>
            <li>세법은 자주 바뀌어서 신고 전에 위택스 안내를 꼭 확인해요.</li>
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
            <li><a href="https://www.law.go.kr/법령/지방세법/제11조" target="_blank" rel="noopener noreferrer">지방세법 제11조</a> — 부동산 취득세 세율</li>
            <li><a href="https://www.law.go.kr/법령/지방세법/제13조의2" target="_blank" rel="noopener noreferrer">지방세법 제13조의2</a> — 다주택자·법인 중과</li>
            <li><a href="https://www.wetax.go.kr" target="_blank" rel="noopener noreferrer">위택스</a> — 지방세 신고·납부</li>
            <li>함께 보면 좋은 계산기: <Link href="/tools/broker-fee">부동산 중개수수료 계산기</Link> · <Link href="/tools/gift-tax">증여세 계산기</Link> · <Link href="/tools/property-tax">재산세 계산기</Link> · <Link href="/tools/income-tax">종합소득세 계산기</Link></li>
          </ul>
                  <p>부동산을 팔 계획이라면 <Link href="/tools/capital-gains-tax">양도소득세 계산기</Link>에서 양도차익과 세금을 단계별로 어림해 볼 수 있어요.</p>
        </article>
      </div>
      <JsonLd data={[breadcrumbLd, appLd, faqLd]} />
    </>
  );
}


