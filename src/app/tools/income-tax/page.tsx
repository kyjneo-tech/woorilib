import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { IncomeTaxCalculator } from "@/components/tools/IncomeTaxCalculator";
import { SITE } from "@/lib/site";

const path = "/tools/income-tax";
const title = "종합소득세 계산기 — 3.3% 낸 프리랜서 5월 환급·추가납부 어림 계산";
const description =
  "1년 총수입, 필요경비, 소득공제, 이미 낸 3.3% 세금을 넣으면 과세표준과 적용 세율, 결정세액, 5월에 돌려받을지 더 낼지를 바로 계산해요. 소득세 8단계 세율표와 계산 예시도 담았어요.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: "website", url: `${SITE.url}${path}`, title, description, locale: "ko_KR" },
  twitter: { card: "summary", title, description },
};

const FAQ_ITEMS = [
  ["3.3%를 냈는데 왜 5월에 신고를 또 하나요?", "3.3%는 미리 뗀 세금(원천징수)이라서예요. 1년치 소득을 모아 실제 세금을 계산한 뒤, 이미 낸 금액과 비교해 차이를 정산하는 게 종합소득세 신고예요."],
  ["필요경비는 어떻게 넣나요?", "장부와 증빙이 있으면 실제 쓴 비용을 넣어요. 장부가 없으면 업종별 단순경비율·기준경비율로 어림하는데, 이 계산기에는 수입 × 경비율 금액을 직접 넣으면 돼요."],
  ["환급액이 마이너스로 나오면요?", "결과 제목이 '추가로 낼 소득세'로 바뀌어요. 이미 낸 세금보다 실제 세금이 많다는 뜻이에요. 지방소득세는 따로 10%가 붙어요."],
];

export default function IncomeTaxPage() {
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
      { "@type": "ListItem", position: 3, name: "종합소득세 계산기", item: url },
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
            <span aria-current="page">종합소득세 계산기</span>
          </nav>
          <p className="eyebrow">2026년 · 5월 신고 준비</p>
          <h1 className="tool-hero__title">{title}</h1>
          <p className="tool-hero__desc">{description}</p>
        </div>
      </section>

      <div className="wrap tool-wrap">
        <IncomeTaxCalculator />
        <AdSlot slot="inArticleTop" label="계산기 아래 광고" />
        <article className="tool-doc prose">
          <h2>계산 순서</h2>
          <ol className="tool-steps">
            <li>총수입금액에서 필요경비를 빼면 소득금액이에요.</li>
            <li>소득금액에서 종합소득공제를 빼면 과세표준이에요.</li>
            <li>과세표준에 세율을 곱하고 누진공제액을 빼면 산출세액이에요.</li>
            <li>산출세액에서 세액공제를 빼면 결정세액이고, 여기서 이미 낸 세금을 빼면 환급 또는 추가 납부액이에요.</li>
          </ol>
          <h2>종합소득세 세율표</h2>
          <table>
            <thead>
              <tr><th>과세표준</th><th>세율</th><th>누진공제</th></tr>
            </thead>
            <tbody>
              <tr><td>1,400만 원 이하</td><td>6%</td><td>없음</td></tr>
              <tr><td>1,400만 원 초과 ~ 5,000만 원</td><td>15%</td><td>126만 원</td></tr>
              <tr><td>5,000만 원 초과 ~ 8,800만 원</td><td>24%</td><td>576만 원</td></tr>
              <tr><td>8,800만 원 초과 ~ 1억 5천만 원</td><td>35%</td><td>1,544만 원</td></tr>
              <tr><td>1억 5천만 원 초과 ~ 3억 원</td><td>38%</td><td>1,994만 원</td></tr>
              <tr><td>3억 원 초과 ~ 5억 원</td><td>40%</td><td>2,594만 원</td></tr>
              <tr><td>5억 원 초과 ~ 10억 원</td><td>42%</td><td>3,594만 원</td></tr>
              <tr><td>10억 원 초과</td><td>45%</td><td>6,594만 원</td></tr>
            </tbody>
          </table>
          <h2>계산 예시: 연 3,600만 원 받은 프리랜서</h2>
          <p>
            월 300만 원씩 12개월, 총수입 3,600만 원에 필요경비 1,000만 원, 소득공제 150만 원, 세액공제 7만 원을 가정해 봐요.
            소득금액은 2,600만 원, 과세표준은 2,450만 원이에요. 세율 15%를 곱하면 3,675,000원이고 누진공제 126만 원을 빼면
            산출세액은 2,415,000원이에요. 세액공제 7만 원을 빼면 결정세액은 2,345,000원이에요.
            3.3%로 이미 낸 소득세는 3,600만 원 × 3% = 1,080,000원이라서, 5월에 1,265,000원을 더 내요.
          </p>
          <p>
            같은 사람이 필요경비를 2,500만 원 쓴 경우에는 소득금액이 1,100만 원, 과세표준이 950만 원이라 6%를 적용해
            산출세액이 570,000원이에요. 세액공제 후 500,000원이니 이미 낸 1,080,000원 중 580,000원을 돌려받아요.
            경비 증빙이 환급 여부를 크게 바꾼다는 점을 확인할 수 있어요.
          </p>
          <h2>계산기를 쓸 때 알아 둘 점</h2>
          <ul>
            <li>다른 소득(근로·연금·기타)이 있으면 합산해서 신고해요. 이 계산기는 사업소득 하나만 본 어림값이에요.</li>
            <li>무기장 가산세, 신고·납부 불성실 가산세, 건강보험료 변화는 반영하지 않았어요.</li>
            <li>지방소득세는 결정세액의 10%이고, 이미 낸 지방소득세와 별도로 정산해요.</li>
            <li>신고 기간은 보통 다음 해 5월 1일~5월 31일이에요. 정확한 일정은 국세청 공지를 확인해요.</li>
          </ul>
          <p>중소기업에 다니는 청년·60세 이상·장애인이라면 <Link href="/tools/sme-employee-tax-reduction">중소기업 취업자 소득세 감면 계산기</Link>로 세금을 90%·70%까지 줄일 수 있는지 확인해 보세요.</p>
          <p>총급여액에서 근로소득공제가 얼마나 빠지는지는 <Link href="/tools/earned-income-deduction">근로소득공제 계산기</Link>에서 구간별로 확인해 보세요.</p>
          <h2>자주 묻는 질문</h2>
          {FAQ_ITEMS.map(([q, a]) => (
            <div key={q}>
              <h3>{q}</h3>
              <p>{a}</p>
            </div>
          ))}
          <h2>근거 자료</h2>
          <ul>
            <li><a href="https://www.law.go.kr/법령/소득세법/제55조" target="_blank" rel="noopener noreferrer">소득세법 제55조</a> — 종합소득세 세율</li>
            <li><a href="https://www.law.go.kr/법령/소득세법/제70조" target="_blank" rel="noopener noreferrer">소득세법 제70조</a> — 종합소득 과세표준 확정신고</li>
            <li><a href="https://www.nts.go.kr" target="_blank" rel="noopener noreferrer">국세청</a> — 홈택스 신고 안내</li>
            <li><Link href="/tools/freelancer-3-3">프리랜서 3.3% 계산기</Link> · <Link href="/tools/net-pay">월급 실수령액 계산기</Link></li>
          </ul>
                  <p>부동산을 팔 계획이라면 <Link href="/tools/capital-gains-tax">양도소득세 계산기</Link>에서 양도차익과 세금을 단계별로 어림해 볼 수 있어요.</p>
        </article>
      </div>
      <JsonLd data={[breadcrumbLd, appLd, faqLd]} />
    </>
  );
}

