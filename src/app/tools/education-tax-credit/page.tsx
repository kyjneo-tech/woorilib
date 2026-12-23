import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { EducationTaxCreditCalculator } from "@/components/tools/EducationTaxCreditCalculator";
import { SITE } from "@/lib/site";

const path = "/tools/education-tax-credit";
const title = "2026 연말정산 교육비 세액공제 계산기 — 공제율 15%·초중고 300만원·대학생 900만원";
const description =
  "자녀 교육비로 돌려받을 세금을 계산해요. 공제율 15%, 취학 전·초중고 1명당 300만원, 대학생 900만원 한도와 교복 50만원·체험학습 30만원 상한을 함께 적용하고 지방소득세까지 보여 줘요.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: "website", url: `${SITE.url}${path}`, title, description, locale: "ko_KR" },
  twitter: { card: "summary", title, description },
};

export default function EducationTaxCreditToolPage() {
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
      { "@type": "ListItem", position: 3, name: "교육비 세액공제 계산기", item: url },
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
            <span aria-current="page">교육비 세액공제 계산기</span>
          </nav>
          <p className="eyebrow">2026년 귀속 · 연말정산 도구</p>
          <h1 className="tool-hero__title">{title}</h1>
          <p className="tool-hero__desc">{description}</p>
        </div>
      </section>

      <div className="wrap tool-wrap">
        <EducationTaxCreditCalculator />
        <AdSlot slot="inArticleTop" label="계산기 아래 광고" />
        <article className="tool-doc prose">
          <h2>교육비 세액공제는 이렇게 계산해요</h2>
          <ol className="tool-steps">
            <li>올해(1월 1일~12월 31일) 본인과 기본공제대상자를 위해 낸 교육비를 사람별로 나눠요.</li>
            <li>취학 전 아동·초·중·고등학생은 1명당 300만원, 대학생은 1명당 900만원까지만 인정해요. 본인과 장애인 특수교육비는 한도가 없어요.</li>
            <li>중·고등학생 교복 구입비는 연 50만원, 현장체험학습비는 연 30만원까지만 교육비로 쳐요. 이 둘도 300만원 안에서 합쳐요.</li>
            <li>인정 금액에 15%를 곱한 만큼이 내 산출세액에서 빠지고, 지방소득세가 그 10%만큼 따로 줄어요.</li>
          </ol>
          <p>
            의료비처럼 총급여의 몇 %를 넘어야 하는 문턱이 없어서, 낸 금액부터 바로 공제돼요. 부양가족 요건은 <Link href="/posts/dependent-deduction-2026">부양가족 공제 가이드</Link>에서 확인해 보세요.
          </p>
          <h2>계산 예시로 결과를 확인해 봐요</h2>
          <table>
            <thead>
              <tr><th>상황</th><th>인정 금액</th><th>소득세 공제 (15%)</th><th>지방소득세 포함</th></tr>
            </thead>
            <tbody>
              <tr><td>초등학생 1명, 교육비 200만원</td><td>200만원</td><td>300,000원</td><td>330,000원</td></tr>
              <tr><td>고등학생 1명, 교육비 400만원 (교복 60만원, 체험학습 20만원 포함)</td><td>300만원 (교복 10만원 초과분 제외 후 한도 적용)</td><td>450,000원</td><td>495,000원</td></tr>
              <tr><td>대학생 1명, 등록금 1,200만원</td><td>900만원</td><td>1,350,000원</td><td>1,485,000원</td></tr>
              <tr><td>본인 대학원 등록금 500만원</td><td>500만원 (한도 없음)</td><td>750,000원</td><td>825,000원</td></tr>
              <tr><td>초등학생 250만원 + 중학생 350만원 + 본인 100만원</td><td>250만원 + 300만원 + 100만원 = 650만원</td><td>975,000원</td><td>1,072,500원</td></tr>
              <tr><td>대학생 900만원, 공제 전 산출세액이 100만원</td><td>900만원</td><td>1,000,000원 (산출세액 한도)</td><td>1,100,000원</td></tr>
            </tbody>
          </table>
          <p>
            자녀가 둘이면 한도도 두 번 적용돼요. 한 명이 300만원을 넘게 내도 다른 자녀 한도로 넘길 수는 없어요.
          </p>
          <h2>학교 구분별로 인정되는 비용</h2>
          <table>
            <thead>
              <tr><th>구분</th><th>1명당 연 한도</th><th>인정되는 대표 비용</th></tr>
            </thead>
            <tbody>
              <tr><td>취학 전 아동</td><td>300만원</td><td>유치원·어린이집 비용, 학원·체육시설 수강료(월 단위, 주 1회 이상 교습)</td></tr>
              <tr><td>초·중·고등학생</td><td>300만원</td><td>수업료·입학금·공납금, 급식비, 교과서, 방과후 학교 수업료, 교복(중·고, 연 50만원), 현장체험학습(연 30만원)</td></tr>
              <tr><td>9세 미만 또는 2학년 이하 초등학생 (2026년 1월 1일 이후 낸 비용)</td><td>300만원 안에서 합산</td><td>예능 학원·체육시설 수강료가 추가돼요</td></tr>
              <tr><td>대학생</td><td>900만원</td><td>등록금 등. 대학원과 학생 본인이 학자금 대출로 낸 돈은 제외</td></tr>
              <tr><td>본인</td><td>없음</td><td>대학원, 직업능력개발훈련 수강료, 학자금 대출 원리금 상환액</td></tr>
              <tr><td>장애인 특수교육비</td><td>없음</td><td>사회복지시설 등에 낸 재활교육비 (지원금은 뺀 금액)</td></tr>
            </tbody>
          </table>
          <h2>계산기를 쓸 때 알아 둘 점</h2>
          <ul>
            <li>결과는 참고용이에요. 공제액은 내가 낼 산출세액 안에서만 적용돼요. 의료비·보험료·교육비 세액공제 등을 모두 합한 금액이 산출세액을 넘으면 넘는 부분은 없는 것으로 봐요.</li>
            <li>교육비 같은 특별세액공제를 신청하면 표준세액공제(연 13만원)는 받을 수 없어요. 공제액이 13만원보다 적다면 표준세액공제가 나을 수 있어요.</li>
            <li>맞벌이라면 자녀를 기본공제 대상으로 올린 쪽이 자녀 교육비 공제도 받아요. 부모님(직계존속)의 일반 교육비는 대상이 아니고, 장애인 특수교육비만 해당돼요.</li>
            <li>한 해에 고등학생에서 대학생이 되면 고등학생 때 낸 금액은 300만원까지만 치고, 대학교 교육비와 더한 뒤 900만원 한도를 적용해요. 이때는 '대학생'을 고르고 인정 금액(고등학교분 최대 300만원 + 대학교분)을 합쳐서 넣어 주세요.</li>
            <li>학자금 대출로 낸 등록금은 대출을 받은 학생이 갚는 시점에 공제돼요. 부모가 대신 갚아도 자녀 몫으로는 안 돼요.</li>
            <li>같은 연말정산 시즌에 <Link href="/tools/medical-expense">의료비 세액공제</Link>, <Link href="/tools/pension-tax-credit">연금저축·IRP 세액공제</Link>, <Link href="/tools/rent-tax-credit">월세 세액공제</Link>, <Link href="/tools/card-deduction">카드 소득공제</Link>와 <Link href="/tools/dependent-deduction">인적공제·자녀세액공제</Link>, <Link href="/tools/donation-deduction">기부금 세액공제</Link>도 함께 계산해 보세요. 놓치기 쉬운 항목은 <Link href="/posts/year-end-tax-missed-deductions-2026">연말정산 놓친 공제 체크리스트</Link>에 정리했어요.</li>
          </ul>
          <h2>자주 묻는 질문</h2>
          <h3>중·고등학생 학원비도 공제되나요?</h3>
          <p>아니에요. 학원비는 취학 전 아동과 9세 미만 또는 2학년 이하 초등학생의 예능·체육 수강료만 대상이에요. 중·고등학생 학원비는 대상이 아니에요.</p>
          <h3>교복값은 얼마까지 되나요?</h3>
          <p>중·고등학생 1명당 연 50만원까지예요. 초등학생 교복은 대상이 아니고, 50만원은 300만원 한도와 별개로 더해지는 금액이 아니라 그 안에 들어가요.</p>
          <h3>자녀가 소득이 있어도 공제되나요?</h3>
          <p>교육비는 기본공제대상자(나이·소득 요건을 갖춘 가족)를 위해 낸 것만 공제돼요. 소득 요건은 지출 연도에 따라 바뀔 수 있어서, 연말정산 전에 국세청 안내로 가족별 기본공제 여부를 먼저 확인해 보세요.</p>
          <h3>대학원 등록금도 자녀 몫으로 공제되나요?</h3>
          <p>자녀의 대학원 교육비는 대상이 아니에요. 대학원은 본인 교육비일 때만 공제돼요.</p>
          <h2>근거 자료</h2>
          <ul>
            <li><a href="https://www.law.go.kr/법령/소득세법/제59조의4" target="_blank" rel="noopener noreferrer">소득세법 제59조의4</a> — 특별세액공제(교육비 세액공제는 제3항)</li>
            <li><a href="https://www.law.go.kr/법령/소득세법시행령/제118조의6" target="_blank" rel="noopener noreferrer">소득세법 시행령 제118조의6</a> — 교육비 세액공제 대상 교육비</li>
            <li><a href="https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?cntntsId=239024&amp;mi=40612" target="_blank" rel="noopener noreferrer">국세청 교육비 세액공제 안내</a></li>
            <li><a href="https://call.nts.go.kr/call/qna/selectQnaInfo.do?ctgId=CTG11910&amp;mi=1318" target="_blank" rel="noopener noreferrer">국세청 국세상담센터 교육비 세액공제</a></li>
          </ul>
        </article>
      </div>
      <JsonLd data={[breadcrumbLd, appLd]} />
    </>
  );
}
