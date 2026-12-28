import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { PensionTaxCreditCalculator } from "@/components/tools/PensionTaxCreditCalculator";
import { SITE } from "@/lib/site";

const path = "/tools/pension-tax-credit";
const title = "2026 연말정산 연금저축·IRP 세액공제 계산기 — 한도 900만원·공제율 15%·12%";
const description =
  "총급여와 연금저축·IRP 납입액으로 세액공제액을 계산해요. 연금저축 600만원, 합산 900만원 한도와 총급여 5,500만원 기준 공제율 15%·12%, 지방소득세까지 한 번에 확인해요.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: "website", url: `${SITE.url}${path}`, title, description, locale: "ko_KR" },
  twitter: { card: "summary", title, description },
};

export default function PensionTaxCreditToolPage() {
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
      { "@type": "ListItem", position: 3, name: "연금저축·IRP 세액공제 계산기", item: url },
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
            <span aria-current="page">연금저축·IRP 세액공제 계산기</span>
          </nav>
          <p className="eyebrow">2026년 귀속 · 연말정산 도구</p>
          <h1 className="tool-hero__title">{title}</h1>
          <p className="tool-hero__desc">{description}</p>
        </div>
      </section>

      <div className="wrap tool-wrap">
        <PensionTaxCreditCalculator />
        <AdSlot slot="inArticleTop" label="계산기 아래 광고" />
        <article className="tool-doc prose">
          <h2>연금계좌 세액공제는 이렇게 계산해요</h2>
          <ol className="tool-steps">
            <li>올해(1월 1일~12월 31일) 본인이 낸 연금저축 납입액은 600만원까지만 인정해요.</li>
            <li>인정된 연금저축에 IRP 본인 납입액을 더해요. 합계가 900만원을 넘으면 900만원까지만 인정해요.</li>
            <li>근로소득만 있고 총급여가 5,500만원 이하(종합소득금액이면 4,500만원 이하)면 15%, 넘으면 12%를 곱해요.</li>
            <li>곱한 금액이 내가 낼 세금(산출세액)에서 빠지고, 지방소득세가 그 10%만큼 따로 줄어요.</li>
          </ol>
          <p>
            한도와 중도해지·연금 수령 세금은 <Link href="/posts/pension-irp-tax-credit-2026">연금저축·IRP 세액공제 가이드</Link>에서 더 자세히 볼 수 있어요.
          </p>
          <h2>계산 예시로 결과를 확인해 봐요</h2>
          <table>
            <thead>
              <tr><th>상황</th><th>인정 납입액</th><th>공제율</th><th>소득세 공제</th><th>지방소득세 포함</th></tr>
            </thead>
            <tbody>
              <tr><td>총급여 5,000만원, 연금저축 300만원</td><td>300만원</td><td>15%</td><td>450,000원</td><td>495,000원</td></tr>
              <tr><td>총급여 5,000만원, 연금저축 600만원 + IRP 300만원</td><td>900만원</td><td>15%</td><td>1,350,000원</td><td>1,485,000원</td></tr>
              <tr><td>총급여 5,000만원, 연금저축에만 900만원</td><td>600만원</td><td>15%</td><td>900,000원</td><td>990,000원</td></tr>
              <tr><td>총급여 5,500만원, 연금저축 600만원 + IRP 300만원</td><td>900만원</td><td>15%</td><td>1,350,000원</td><td>1,485,000원</td></tr>
              <tr><td>총급여 5,600만원, 연금저축 600만원 + IRP 300만원</td><td>900만원</td><td>12%</td><td>1,080,000원</td><td>1,188,000원</td></tr>
              <tr><td>총급여 8,000만원, 연금저축 200만원 + IRP 800만원</td><td>900만원 (합계 1,000만원 중)</td><td>12%</td><td>1,080,000원</td><td>1,188,000원</td></tr>
              <tr><td>총급여 5,000만원, 600만원 + 300만원, 공제 전 산출세액이 80만원</td><td>900만원</td><td>15%</td><td>800,000원 (산출세액 한도)</td><td>880,000원</td></tr>
            </tbody>
          </table>
          <p>
            같은 900만원을 넣어도 총급여가 5,500만원을 넘으면 지방소득세 포함 297,000원이 줄어요. 문턱 근처라면 올해 총급여가 얼마인지 먼저 확인해 보세요.
          </p>
          <h2>납입 한도와 공제 한도는 달라요</h2>
          <table>
            <thead>
              <tr><th>구분</th><th>기준</th></tr>
            </thead>
            <tbody>
              <tr><td>세액공제 대상 (연금저축)</td><td>연 600만원</td></tr>
              <tr><td>세액공제 대상 (연금저축 600만원 이내 금액 + IRP 등 퇴직연금계좌)</td><td>합산 연 900만원</td></tr>
              <tr><td>공제율</td><td>12%, 총급여 5,500만원 이하(종합소득금액 4,500만원 이하)는 15%</td></tr>
              <tr><td>납입 자체의 한도</td><td>연금계좌 합계 연 1,800만원 (공제는 900만원까지)</td></tr>
              <tr><td>공제 대상에서 빠지는 돈</td><td>회사가 넣은 DC형 부담금, 이연된 퇴직소득, 다른 연금계좌에서 옮겨 온 금액</td></tr>
              <tr><td>ISA 만기 자금을 연금계좌로 옮길 때</td><td>옮긴 금액의 10%, 최대 300만원까지 공제 대상이 늘어나요 (이 계산기에는 반영하지 않았어요)</td></tr>
            </tbody>
          </table>
          <h2>계산기를 쓸 때 알아 둘 점</h2>
          <ul>
            <li>결과는 참고용이에요. 공제액은 내가 낼 산출세액 안에서만 적용돼요. 다른 세액공제가 많으면 연금계좌 공제를 다 못 받을 수 있어요.</li>
            <li>2026년 몫은 12월 31일까지 계좌에 들어간 금액이에요. 마지막 날 이체가 그날 처리되는지는 금융회사에 확인하세요.</li>
            <li>공제받은 돈을 연금이 아닌 방식으로 꺼내면 기타소득세 16.5%가 붙어요. 노후 자금으로 묶어 둘 수 있는 만큼만 넣으세요.</li>
            <li>같은 연말정산 시즌에 <Link href="/tools/medical-expense">의료비 세액공제</Link>, <Link href="/tools/education-tax-credit">교육비 세액공제</Link>, <Link href="/tools/rent-tax-credit">월세 세액공제</Link>, <Link href="/tools/card-deduction">카드 소득공제</Link>, <Link href="/tools/donation-deduction">기부금 세액공제</Link>, <Link href="/tools/insurance-premium-credit">보험료 세액공제</Link>도 함께 계산해 보세요.</li>
          </ul>
          <p>퇴직금에 붙는 세금은 <Link href="/tools/retirement-income-tax">퇴직소득세 계산기</Link>로 단계별로 계산해 보세요.</p>
          <h2>자주 묻는 질문</h2>
          <h3>연금저축에 900만원을 다 넣으면 900만원이 공제되나요?</h3>
          <p>아니에요. 연금저축은 600만원까지만 인정돼요. 900만원을 채우려면 연금저축 600만원에 IRP를 300만원 더 넣거나, IRP에만 넣는 식으로 나눠야 해요.</p>
          <h3>회사가 퇴직연금(DC)을 넣어 주는데 그것도 공제되나요?</h3>
          <p>회사가 부담한 금액은 공제 대상이 아니에요. 내가 추가로 낸 금액만 대상이에요.</p>
          <h3>총급여가 5,500만원인데 15%인가요, 12%인가요?</h3>
          <p>5,500만원 이하면 15%라서 정확히 5,500만원은 15%예요. 1원이라도 넘으면 12%가 적용돼요.</p>
          <h3>환급액이 공제액과 똑같은가요?</h3>
          <p>꼭 그렇지는 않아요. 공제는 내가 낼 세금에서 빼 주는 방식이라, 이미 낸 세금(결정세액)이 적으면 돌려받는 돈은 공제액보다 작을 수 있어요.</p>
          <h2>근거 자료</h2>
          <ul>
            <li><a href="https://www.law.go.kr/법령/소득세법/제59조의3" target="_blank" rel="noopener noreferrer">소득세법 제59조의3</a> — 연금계좌세액공제</li>
            <li><a href="https://www.law.go.kr/법령/소득세법시행령/제40조의2" target="_blank" rel="noopener noreferrer">소득세법 시행령 제40조의2</a> — 연금계좌 납입한도</li>
            <li><a href="https://call.nts.go.kr/call/qna/selectQnaInfo.do?ctgId=CTG11905&amp;mi=1318" target="_blank" rel="noopener noreferrer">국세청 국세상담센터 연금계좌세액공제</a></li>
          </ul>
        </article>
      </div>
      <JsonLd data={[breadcrumbLd, appLd]} />
    </>
  );
}