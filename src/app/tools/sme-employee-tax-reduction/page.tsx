import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { SmeEmployeeTaxReductionCalculator } from "@/components/tools/SmeEmployeeTaxReductionCalculator";
import { SITE } from "@/lib/site";

const path = "/tools/sme-employee-tax-reduction";
const title = "2026 중소기업 취업자 소득세 감면 계산기 — 청년 90%·연 200만원 한도·감면 종료월";
const description =
  "중소기업에 취업한 청년(90%, 5년)과 60세 이상·장애인·경력단절근로자(70%, 3년)의 소득세 감면액을 연 200만원 한도로 계산하고, 병역 차감 나이와 감면이 끝나는 달까지 알려 줘요.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: "website", url: `${SITE.url}${path}`, title, description, locale: "ko_KR" },
  twitter: { card: "summary", title, description },
};

export default function SmeEmployeeTaxReductionToolPage() {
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
      { "@type": "ListItem", position: 3, name: "중소기업 취업자 소득세 감면 계산기", item: url },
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
            <span aria-current="page">중소기업 취업자 소득세 감면 계산기</span>
          </nav>
          <p className="eyebrow">2026년 귀속 · 연말정산 도구</p>
          <h1 className="tool-hero__title">{title}</h1>
          <p className="tool-hero__desc">{description}</p>
        </div>
      </section>

      <div className="wrap tool-wrap">
        <SmeEmployeeTaxReductionCalculator />
        <AdSlot slot="inArticleTop" label="계산기 아래 광고" />
        <article className="tool-doc prose">
          <h2>소득세 감면은 이렇게 계산해요</h2>
          <ol className="tool-steps">
            <li>내 회사가 중소기업기본법상 중소기업이고, 시행령이 정한 감면 대상 업종인지 먼저 확인해요.</li>
            <li>입사일(근로계약 체결일) 기준으로 청년인지, 60세 이상·장애인·경력단절근로자인지 가려요.</li>
            <li>그 회사에서 받은 월급에 매겨지는 소득세(산출세액)에 청년은 90%, 그 외는 70%를 곱해요.</li>
            <li>곱한 값이 연 200만원을 넘으면 200만원까지만 감면해요. 이 한도는 감면 기간 전체가 아니라 해마다 적용돼요.</li>
            <li>감면은 입사일부터 청년 5년, 그 외 3년이 되는 날이 속하는 달까지 받은 월급에만 해당해요.</li>
          </ol>
          <p>
            내가 낸 돈을 빼 주는 소득공제와 달리, 계산된 세금 자체를 깎아 주는 세액감면이에요. 그래서 월급이 많아 세금이 클수록 90%의 효과는 커지지만, 산출세액이 청년은 약 222만원, 70% 대상은 약 286만원을 넘으면 200만원 한도에 걸려요.
          </p>
          <h2>산출세액별 계산 예시</h2>
          <table>
            <thead>
              <tr><th>대상</th><th>1년 산출세액</th><th>감면율 적용액</th><th>실제 감면액</th><th>감면 후 소득세</th></tr>
            </thead>
            <tbody>
              <tr><td>청년 90%</td><td>100만원</td><td>900,000원</td><td>900,000원</td><td>100,000원</td></tr>
              <tr><td>청년 90%</td><td>150만원</td><td>1,350,000원</td><td>1,350,000원</td><td>150,000원</td></tr>
              <tr><td>청년 90%</td><td>200만원</td><td>1,800,000원</td><td>1,800,000원</td><td>200,000원</td></tr>
              <tr><td>청년 90%</td><td>222만원</td><td>1,998,000원</td><td>1,998,000원</td><td>222,000원</td></tr>
              <tr><td>청년 90%</td><td>250만원</td><td>2,250,000원</td><td>2,000,000원 (한도)</td><td>500,000원</td></tr>
              <tr><td>70% 대상</td><td>100만원</td><td>700,000원</td><td>700,000원</td><td>300,000원</td></tr>
              <tr><td>70% 대상</td><td>200만원</td><td>1,400,000원</td><td>1,400,000원</td><td>600,000원</td></tr>
              <tr><td>70% 대상</td><td>300만원</td><td>2,100,000원</td><td>2,000,000원 (한도)</td><td>1,000,000원</td></tr>
            </tbody>
          </table>
          <p>
            표 값은 계산기와 같은 식(산출세액 × 감면율, 원 미만 버림, 200만원 한도)으로 맞춰 봤어요. 한도에 걸리는 경계는 청년이 2,222,223원, 70% 대상이 2,857,143원이에요.
          </p>
          <h2>누가 대상인가요?</h2>
          <table>
            <thead>
              <tr><th>구분</th><th>요건 (근로계약 체결일 기준)</th><th>감면 기간</th><th>감면율</th></tr>
            </thead>
            <tbody>
              <tr><td>청년</td><td>만 15세 이상 34세 이하. 병역 복무기간(최대 6년)은 뺀 나이로 판단</td><td>5년</td><td>90%</td></tr>
              <tr><td>60세 이상</td><td>만 60세 이상</td><td>3년</td><td>70%</td></tr>
              <tr><td>장애인 등</td><td>장애인복지법상 장애인, 국가유공자 상이자, 5·18민주화운동부상자, 고엽제후유증 장애등급 판정자</td><td>3년</td><td>70%</td></tr>
              <tr><td>경력단절근로자</td><td>같은 기업에서 1년 이상 근무 후 결혼·임신·출산·육아·자녀교육·가족돌봄으로 퇴직하고, 퇴직 후 2~15년 이내 동종업종에 취업. 최대주주나 그 특수관계인이 아닐 것</td><td>3년</td><td>70%</td></tr>
            </tbody>
          </table>
          <p>
            병역 차감 예시: 현역병으로 2년을 복무하고 만 35세에 근로계약을 맺으면 35세에서 2년을 뺀 만 33세로 보아 청년 요건을 채워요. 다만 전문연구요원·산업기능요원의 대체복무 기간은 빼지 않아요.
          </p>
          <h2>신청을 안 하면 어떻게 되나요?</h2>
          <ul>
            <li>감면은 자동이 아니에요. 근로자가 「중소기업 취업자 소득세 감면신청서」를 회사에 내야 해요. 신청서 서식은 조세특례제한법 시행규칙 별지 제11호서식이에요.</li>
            <li>청년은 병역 복무기간 증명서류를 붙이고, 장애인은 장애인등록증 같은 증빙을 붙여요.</li>
            <li>회사는 감면 요건을 확인한 뒤 감면대상명세서를 관할 세무서에 내고, 연말정산 때 근로소득 지급명세서에 감면세액을 반영해요.</li>
            <li>이직해도 감면 기간은 처음 감면받은 취업일부터 이어서 계산해요. 새로 5년이 되는 것이 아니에요.</li>
            <li>감면 대상이 아닌 것으로 확인되면 감면받은 세액을 다시 내야 하니 회사 급여 담당자에게 업종을 먼저 물어보세요.</li>
          </ul>
          <h2>계산기를 쓸 때 알아 둘 점</h2>
          <ul>
            <li>취업 기한이 중요해요. 확인한 조문(조세특례제한법 제30조 제1항)은 2026년 12월 31일까지 취업한 경우를 대상으로 해요. 2027년 이후 입사자에게 적용될지는 연장 개정이 공포됐는지 국세청 안내로 꼭 확인해 주세요.</li>
            <li>이 계산기는 산출세액을 직접 넣는 방식이에요. 월급으로 소득세를 먼저 구하려면 <Link href="/tools/income-tax">소득세 계산기</Link>나 <Link href="/tools/net-pay">월급 실수령액 계산기</Link>를 쓰세요.</li>
            <li>연말정산의 다른 공제는 <Link href="/tools/dependent-deduction">인적공제</Link>, <Link href="/tools/medical-expense">의료비</Link>, <Link href="/tools/rent-tax-credit">월세</Link>, <Link href="/tools/insurance-premium-credit">보험료</Link> 계산기에서 따로 봐요. 놓치기 쉬운 항목은 <Link href="/posts/year-end-tax-missed-deductions-2026">연말정산 놓친 공제 체크리스트</Link>에 모았어요.</li>
            <li>지방소득세와 감면 후 다른 세액공제의 한도 적용은 이 계산기에서 계산하지 않아요.</li>
          </ul>
          <h2>자주 묻는 질문</h2>
          <h3>200만원 한도는 5년 합계인가요?</h3>
          <p>아니에요. 조문이 과세기간별로 200만원을 한도로 한다고 정해서, 해마다 최대 200만원까지 감면돼요.</p>
          <h3>감면 신청을 늦게 해도 되나요?</h3>
          <p>신청 기한은 취업일이 속한 달의 다음 달 말일로 안내돼요. 기한이 지나도 신청서를 낼 수 있고 취업일부터 적용된다는 설명이 있지만, 회사 처리 방식이 다를 수 있으니 급여 담당자나 관할 세무서에 확인하세요.</p>
          <h3>만 35세인데도 청년이 될 수 있나요?</h3>
          <p>병역을 이행했다면 그 기간(최대 6년)을 뺀 나이가 34세 이하일 때 해당돼요. 병역 복무기간을 개월 단위로 계산기에 넣어 확인해 보세요.</p>
          <h3>월급이 적어서 세금이 거의 없으면요?</h3>
          <p>감면은 낼 소득세를 깎는 제도라서 산출세액이 작으면 감면액도 작아요. 매달 떼인 소득세가 있어도 연말정산에서 결정세액이 0이면 돌려받는 돈은 낸 세금 범위 안에서만 생겨요.</p>
          <h2>근거 자료</h2>
          <ul>
            <li><a href="https://law.go.kr/LSW/lsLinkCommonInfo.do?lsJoLnkSeq=1033491967" target="_blank" rel="noopener noreferrer">조세특례제한법 제30조</a> — 청년 100분의 90, 그 외 100분의 70, 과세기간별 200만원 한도, 취업 기한 2026년 12월 31일</li>
            <li><a href="https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?cntntsId=239023&mi=40632" target="_blank" rel="noopener noreferrer">국세청 중소기업 취업자 소득세 감면</a> — 대상별 요건·감면 기간·감면율 표</li>
            <li><a href="https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lspttninfSeq=194281" target="_blank" rel="noopener noreferrer">조세특례제한법 시행령 제27조</a> — 청년 연령 정의와 병역 차감, 장애인 범위</li>
            <li><a href="https://www.korea.kr/news/policyNewsView.do?newsId=148978646" target="_blank" rel="noopener noreferrer">정책브리핑 국세청 청년 연말정산 가이드 (2026.12.23)</a> — 청년 5년 90%, 200만원 한도, 병역 차감, 이직 시 기간 통산</li>
          </ul>
        </article>
      </div>
      <JsonLd data={[breadcrumbLd, appLd]} />
    </>
  );
}
