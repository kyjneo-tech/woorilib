import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { DependentDeductionCalculator } from "@/components/tools/DependentDeductionCalculator";
import { SITE } from "@/lib/site";

const path = "/tools/dependent-deduction";
const title = "2026 연말정산 인적공제·자녀세액공제 계산기 — 기본공제 150만원·추가공제·자녀 25만원";
const description =
  "본인·배우자·부양가족 수로 기본공제 150만원, 경로우대·장애인·부녀자·한부모 추가공제, 자녀세액공제(1명 25만원·2명 55만원)와 출산·입양 공제를 한 번에 계산해 줄어드는 세금을 보여 줘요.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: "website", url: `${SITE.url}${path}`, title, description, locale: "ko_KR" },
  twitter: { card: "summary", title, description },
};

export default function DependentDeductionToolPage() {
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
      { "@type": "ListItem", position: 3, name: "인적공제·자녀세액공제 계산기", item: url },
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
            <span aria-current="page">인적공제·자녀세액공제 계산기</span>
          </nav>
          <p className="eyebrow">2026년 귀속 · 연말정산 도구</p>
          <h1 className="tool-hero__title">{title}</h1>
          <p className="tool-hero__desc">{description}</p>
        </div>
      </section>

      <div className="wrap tool-wrap">
        <DependentDeductionCalculator />
        <AdSlot slot="inArticleTop" label="계산기 아래 광고" />
        <article className="tool-doc prose">
          <h2>인적공제와 자녀세액공제는 이렇게 계산해요</h2>
          <ol className="tool-steps">
            <li>본인, 배우자, 요건을 채운 부양가족 수에 1명당 150만원을 곱해 기본공제를 구해요.</li>
            <li>기본공제 대상자 중 70세 이상은 1명당 100만원, 장애인은 1명당 200만원을 더해요. 부녀자는 50만원, 한부모는 100만원이고 둘 다 해당하면 한부모만 받아요.</li>
            <li>인적공제 합계에 내 소득세율을 곱한 만큼 소득세가 줄어요. 소득공제라서 공제액이 그대로 돌려받는 돈이 되지는 않아요.</li>
            <li>기본공제를 받는 자녀 중 9세 이상(2026년 귀속)의 수로 자녀세액공제를 구해요. 1명 25만원, 2명 55만원, 3명부터는 55만원에 2명을 넘는 1명당 40만원을 더해요. 이 금액은 세금에서 바로 빠져요.</li>
            <li>올해 출산·입양 신고한 자녀가 있으면 첫째 30만원, 둘째 50만원, 셋째 이상 70만원을 세액공제로 따로 받아요.</li>
          </ol>
          <p>
            누구를 부양가족으로 올릴 수 있는지는 <Link href="/posts/dependent-deduction-2026">부양가족 공제 조건 정리</Link>에서 나이와 소득 기준 표로 볼 수 있어요. 이 계산기는 요건을 이미 확인한 가족 수를 넣어서 절세 효과를 알아보는 용도예요.
          </p>
          <h2>계산 예시로 결과를 확인해 봐요</h2>
          <table>
            <thead>
              <tr><th>가족 구성</th><th>인적공제 합계</th><th>세액공제</th><th>소득세 감소 (15%)</th><th>소득세 감소 (24%)</th></tr>
            </thead>
            <tbody>
              <tr><td>본인만</td><td>150만원</td><td>없음</td><td>225,000원</td><td>360,000원</td></tr>
              <tr><td>본인 + 배우자 + 9세 이상 자녀 1명</td><td>450만원</td><td>자녀 25만원</td><td>925,000원</td><td>1,330,000원</td></tr>
              <tr><td>본인 + 배우자 + 9세 이상 자녀 2명</td><td>600만원</td><td>자녀 55만원</td><td>1,450,000원</td><td>1,990,000원</td></tr>
              <tr><td>본인 + 배우자 + 9세 이상 자녀 3명</td><td>750만원</td><td>자녀 95만원 (55만 + 40만)</td><td>2,075,000원</td><td>2,750,000원</td></tr>
              <tr><td>본인 + 70세 이상 어머니(경로우대)</td><td>300만 + 100만 = 400만원</td><td>없음</td><td>600,000원</td><td>960,000원</td></tr>
              <tr><td>한부모 + 9세 이상 자녀 1명</td><td>300만 + 한부모 100만 = 400만원</td><td>자녀 25만원</td><td>850,000원</td><td>1,210,000원</td></tr>
              <tr><td>본인 + 배우자 + 올해 태어난 첫째</td><td>450만원</td><td>출산 30만원 (자녀세액공제 대상 나이는 아직 아님)</td><td>975,000원</td><td>1,380,000원</td></tr>
              <tr><td>본인 + 장애인인 아버지(기본공제 대상)</td><td>300만 + 장애인 200만 = 500만원</td><td>없음</td><td>750,000원</td><td>1,200,000원</td></tr>
            </tbody>
          </table>
          <p>
            예시 값은 계산기와 같은 식으로 맞춰 봤어요. 모두 인적공제 합계에 세율을 곱하고, 세액공제는 그대로 더한 소득세 감소액이에요. 지방소득세는 이 금액의 10%가 따로 줄어요.
          </p>
          <h2>공제 한눈에 비교</h2>
          <table>
            <thead>
              <tr><th>구분</th><th>금액</th><th>방식</th><th>대상</th><th>근거</th></tr>
            </thead>
            <tbody>
              <tr><td>기본공제</td><td>1명당 150만원</td><td>소득공제</td><td>본인, 배우자, 생계를 같이하는 부양가족(연 소득금액 100만원 이하, 근로소득만 있으면 총급여 500만원 이하)</td><td>소득세법 제50조</td></tr>
              <tr><td>경로우대</td><td>1명당 100만원</td><td>소득공제</td><td>기본공제대상자 중 70세 이상</td><td>소득세법 제51조</td></tr>
              <tr><td>장애인</td><td>1명당 200만원</td><td>소득공제</td><td>기본공제대상자 중 장애인</td><td>소득세법 제51조</td></tr>
              <tr><td>부녀자</td><td>50만원</td><td>소득공제</td><td>종합소득금액 3천만원 이하 요건을 채운 여성 거주자</td><td>소득세법 제51조</td></tr>
              <tr><td>한부모</td><td>100만원</td><td>소득공제</td><td>배우자 없이 기본공제 대상 자녀를 키우는 거주자 (부녀자 공제와 겹치면 한부모만)</td><td>소득세법 제51조</td></tr>
              <tr><td>자녀세액공제</td><td>1명 25만원, 2명 55만원, 3명 이상은 55만원 + 2명 초과 1명당 40만원</td><td>세액공제</td><td>기본공제를 받는 자녀 중 9세 이상(2026년 귀속)</td><td>소득세법 제59조의2 제1항</td></tr>
              <tr><td>출산·입양 세액공제</td><td>첫째 30만원, 둘째 50만원, 셋째 이상 70만원</td><td>세액공제</td><td>해당 연도에 출산하거나 입양 신고한 자녀</td><td>소득세법 제59조의2 제3항</td></tr>
            </tbody>
          </table>
          <h2>계산기를 쓸 때 알아 둘 점</h2>
          <ul>
            <li>결과는 참고용이에요. 인적공제는 과세표준을 줄이는 방식이라, 공제를 받아 세율 구간이 바뀌면 실제 절세액이 달라질 수 있어요.</li>
            <li>자녀세액공제의 나이 기준은 해마다 바뀌어 왔어요. 이 계산기는 국세청 2026년 귀속 안내의 9세 이상을 기준으로 해요. 아이가 경계 나이라면 국세청 안내에서 출생연도 기준을 꼭 확인해 주세요.</li>
            <li>자녀세액공제와 출산·입양 세액공제는 서로 따로 계산해서 둘 다 받을 수 있어요. 국세청 안내의 사례에서도 한 가족이 둘을 함께 받아요.</li>
            <li>부부가 같은 자녀를 중복으로 올리면 안 돼요. 맞벌이는 자녀를 한쪽에 올리면 그 자녀의 자녀세액공제도 그쪽에서 받아요. 소득이 높은 쪽이 세율이 높아 소득공제 효과는 크지만, 카드 공제 문턱 등 다른 항목도 함께 따져 봐요.</li>
            <li>가족 한 명이 소득 요건을 넘으면 그 사람의 기본공제뿐 아니라 그 몫의 카드 사용액, 보험료, 교육비, 기부금 공제도 같이 빠져요.</li>
            <li>같은 시즌에 <Link href="/tools/education-tax-credit">교육비 세액공제</Link>, <Link href="/tools/medical-expense">의료비 세액공제</Link>, <Link href="/tools/card-deduction">카드 소득공제</Link>, <Link href="/tools/pension-tax-credit">연금저축·IRP 세액공제</Link>, <Link href="/tools/housing-fund-deduction">주택자금 소득공제</Link>, <Link href="/tools/insurance-premium-credit">보험료 세액공제</Link>, <Link href="/tools/sme-employee-tax-reduction">중소기업 취업자 소득세 감면</Link>도 함께 계산해 보세요. 놓치기 쉬운 항목은 <Link href="/posts/year-end-tax-missed-deductions-2026">연말정산 놓친 공제 체크리스트</Link>에 정리했어요.</li>
          </ul>
          <h2>자주 묻는 질문</h2>
          <h3>자녀가 9세 미만이면 공제가 하나도 없나요?</h3>
          <p>아니에요. 기본공제 150만원은 20세 이하 자녀라면 나이 하한 없이 받아요. 9세 미만은 자녀세액공제의 자녀 수에만 들어가지 않아요. 올해 태어났거나 입양 신고했다면 출산·입양 세액공제는 따로 받아요.</p>
          <h3>자녀가 셋인데 막내가 9세 미만이면 얼마를 받나요?</h3>
          <p>자녀세액공제는 기본공제를 받는 9세 이상 자녀 수로 세어요. 9세 이상이 둘이면 55만원이에요. 셋째가 올해 태어났다면 출산·입양 세액공제 70만원이 따로 붙어요.</p>
          <h3>20세가 넘은 자녀도 공제되나요?</h3>
          <p>일반 자녀는 20세 이하여야 기본공제를 받아요. 국세청 안내도 20세를 넘어 기본공제 대상이 아닌 자녀는 자녀세액공제를 받을 수 없다고 설명해요. 장애인은 나이 제한이 없지만 소득 요건은 채워야 해요.</p>
          <h3>부녀자 공제와 한부모 공제를 같이 받나요?</h3>
          <p>둘 다 해당하면 한부모 공제 100만원만 적용돼요.</p>
          <h2>근거 자료</h2>
          <ul>
            <li><a href="https://www.law.go.kr/법령/소득세법/제50조" target="_blank" rel="noopener noreferrer">소득세법 제50조</a> — 기본공제 1명당 150만원</li>
            <li><a href="https://www.law.go.kr/법령/소득세법/제51조" target="_blank" rel="noopener noreferrer">소득세법 제51조</a> — 경로우대 100만원, 장애인 200만원, 부녀자 50만원, 한부모 100만원</li>
            <li><a href="https://www.law.go.kr/법령/소득세법/제59조의2" target="_blank" rel="noopener noreferrer">소득세법 제59조의2</a> — 자녀세액공제(제1항), 출산·입양 세액공제(제3항)</li>
            <li><a href="https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?cntntsId=239095" target="_blank" rel="noopener noreferrer">국세청 출산세액공제·자녀세액공제 안내</a> — 9세 이상 기준, 금액표, 사례</li>
          </ul>
        </article>
      </div>
      <JsonLd data={[breadcrumbLd, appLd]} />
    </>
  );
}
