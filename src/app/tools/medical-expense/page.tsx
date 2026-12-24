import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { MedicalExpenseCalculator } from "@/components/tools/MedicalExpenseCalculator";
import { SITE } from "@/lib/site";

const path = "/tools/medical-expense";
const title = "2026 연말정산 의료비 세액공제 계산기 — 총급여 3% 문턱·700만원 한도·난임 30%";
const description =
  "총급여와 병원비로 의료비 세액공제액을 계산해요. 총급여 3% 문턱을 빼는 순서, 일반 700만원 한도, 미숙아 20%·난임시술 30% 공제율까지 한 번에 확인해요.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: "website", url: `${SITE.url}${path}`, title, description, locale: "ko_KR" },
  twitter: { card: "summary", title, description },
};

export default function MedicalExpenseToolPage() {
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
      { "@type": "ListItem", position: 3, name: "의료비 세액공제 계산기", item: url },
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
            <span aria-current="page">의료비 세액공제 계산기</span>
          </nav>
          <p className="eyebrow">2026년 귀속 · 연말정산 도구</p>
          <h1 className="tool-hero__title">{title}</h1>
          <p className="tool-hero__desc">{description}</p>
        </div>
      </section>

      <div className="wrap tool-wrap">
        <MedicalExpenseCalculator />
        <AdSlot slot="inArticleTop" label="계산기 아래 광고" />
        <article className="tool-doc prose">
          <h2>의료비 세액공제는 이렇게 계산해요</h2>
          <ol className="tool-steps">
            <li>올해 낸 의료비를 네 칸(일반, 본인·6세 이하·65세 이상·장애인 등, 미숙아·선천성이상아, 난임시술)으로 나눠요. 실손보험금으로 돌려받은 돈은 빼요.</li>
            <li>총급여에 3%를 곱한 금액이 문턱이에요. 먼저 일반 칸에서 문턱을 빼요.</li>
            <li>일반 칸이 문턱에 못 미치면 모자란 만큼을 본인 칸, 미숙아 칸, 난임 칸 순서로 이어서 빼요.</li>
            <li>일반 칸은 문턱을 뺀 뒤 연 700만원까지만 인정돼요. 나머지 칸은 한도가 없어요.</li>
            <li>일반·본인 칸은 15%, 미숙아·선천성이상아는 20%, 난임시술은 30%를 곱한 금액이 세금에서 빠져요.</li>
          </ol>
          <p>
            어떤 병원비가 들어가는지, 간소화 자료에서 빠진 영수증은 어떻게 챙기는지는{" "}
            <Link href="/posts/medical-expense-tax-credit-2026">의료비 세액공제 대상·한도 정리</Link>에서 자세히 볼 수 있어요.
          </p>

          <h2>총급여별 3% 문턱 한눈에 보기</h2>
          <table>
            <thead>
              <tr><th>총급여</th><th>3% 문턱</th><th>일반 칸에서 공제가 시작되는 의료비</th></tr>
            </thead>
            <tbody>
              <tr><td>3,000만원</td><td>900,000원</td><td>900,001원부터</td></tr>
              <tr><td>4,000만원</td><td>1,200,000원</td><td>1,200,001원부터</td></tr>
              <tr><td>5,000만원</td><td>1,500,000원</td><td>1,500,001원부터</td></tr>
              <tr><td>6,000만원</td><td>1,800,000원</td><td>1,800,001원부터</td></tr>
              <tr><td>7,000만원</td><td>2,100,000원</td><td>2,100,001원부터</td></tr>
              <tr><td>8,000만원</td><td>2,400,000원</td><td>2,400,001원부터</td></tr>
            </tbody>
          </table>

          <h2>계산 예시로 결과를 확인해 봐요</h2>
          <table>
            <thead>
              <tr><th>상황</th><th>공제 대상</th><th>세액공제액</th></tr>
            </thead>
            <tbody>
              <tr><td>총급여 5,000만원, 배우자·가족 의료비 300만원</td><td>300만원 − 문턱 150만원 = 150만원 (15%)</td><td>225,000원</td></tr>
              <tr><td>총급여 4,000만원, 본인 의료비 500만원</td><td>500만원 − 문턱 120만원 = 380만원 (15%)</td><td>570,000원</td></tr>
              <tr><td>총급여 5,000만원, 가족 의료비 1,200만원</td><td>1,050만원이지만 700만원 한도 (15%)</td><td>1,050,000원</td></tr>
              <tr><td>총급여 6,000만원, 가족 100만원 + 본인 200만원</td><td>문턱 180만원 중 80만원이 본인 칸에서 빠져 120만원 (15%)</td><td>180,000원</td></tr>
              <tr><td>총급여 5,000만원, 가족 200만원 + 미숙아 치료비 300만원</td><td>가족 칸 50만원(15%) + 미숙아 300만원(20%)</td><td>675,000원</td></tr>
              <tr><td>총급여 5,000만원, 난임시술비 600만원만 있을 때</td><td>600만원 − 문턱 150만원 = 450만원 (30%)</td><td>1,350,000원</td></tr>
              <tr><td>총급여 3,000만원, 가족 의료비 50만원</td><td>문턱 90만원에 못 미침</td><td>0원</td></tr>
            </tbody>
          </table>
          <p>
            난임시술비는 공제율이 가장 높지만 문턱을 맨 마지막에 빼요. 그래서 다른 의료비가 많을수록 난임시술비는 문턱을 덜 깎여요.
          </p>

          <h2>공제 대상과 제외 항목</h2>
          <table>
            <thead>
              <tr><th>구분</th><th>내용</th></tr>
            </thead>
            <tbody>
              <tr><td>들어가는 것</td><td>의료기관 진찰·치료·질병예방 비용, 치료·요양용 약(한약 포함), 장애인 보장구와 처방받은 의료기기, 보청기, 장기요양급여 본인부담금, 장애인활동지원급여 본인부담금</td></tr>
              <tr><td>금액 상한이 있는 것</td><td>안경·콘택트렌즈는 1명당 연 50만원, 산후조리원은 출산 1회당 200만원까지</td></tr>
              <tr><td>빠지는 것</td><td>실손의료보험금으로 돌려받은 금액, 미용·성형수술 비용, 건강증진을 위한 의약품 구입비</td></tr>
              <tr><td>대상 가족</td><td>기본공제대상자라면 나이와 소득 제한 없이 의료비를 넣을 수 있어요</td></tr>
            </tbody>
          </table>

          <h2>계산기를 쓸 때 알아 둘 점</h2>
          <ul>
            <li>결과는 참고용이에요. 의료비·보험료·교육비 세액공제를 합친 금액이 내 산출세액보다 크면 넘는 부분은 공제되지 않아요.</li>
            <li>실손보험금은 내가 낸 병원비에서 빼고 입력해야 해요. 그대로 넣으면 공제액이 부풀려져요.</li>
            <li>부부가 각자 병원비를 냈다면 문턱이 각자의 총급여 3%로 따로 걸려요. 의료비를 한 사람에게 몰아 신청하면 문턱을 한 번만 넘기면 돼요.</li>
            <li>같은 연말정산 시즌에 <Link href="/tools/card-deduction">카드 소득공제</Link>, <Link href="/tools/donation-deduction">기부금 세액공제</Link>, <Link href="/tools/rent-tax-credit">월세 세액공제</Link>, <Link href="/tools/pension-tax-credit">연금저축·IRP 세액공제</Link>, <Link href="/tools/education-tax-credit">교육비 세액공제</Link>, <Link href="/tools/insurance-premium-credit">보험료 세액공제</Link>도 함께 계산해 보세요.</li>
          </ul>

          <h2>자주 묻는 질문</h2>
          <h3>부모님 병원비도 공제되나요?</h3>
          <p>부모님이 내 기본공제대상자라면 나이와 소득 제한 없이 내가 낸 병원비를 넣을 수 있어요. 65세 이상이면 한도 없는 칸에 들어가고, 65세 미만이면 700만원 한도가 걸리는 일반 칸에 들어가요. 다른 형제가 부모님을 기본공제로 올렸다면 넣을 수 없어요.</p>
          <h3>의료비가 문턱에 못 미치면 다음 해로 넘길 수 있나요?</h3>
          <p>의료비는 이월되지 않아요. 문턱을 넘지 못하면 올해는 공제가 없어요. 가족의 병원비를 한 사람에게 모으면 문턱을 넘기기 쉬워져요.</p>
          <h3>치과 임플란트나 교정도 들어가나요?</h3>
          <p>치료 목적이라면 의료기관에 낸 비용으로 들어가요. 미용·성형이 목적이면 제외돼요. 영수증에서 치료 항목인지 확인해 두세요.</p>
          <h3>산후조리원비는 얼마까지 되나요?</h3>
          <p>출산 1회당 200만원까지 의료비로 인정돼요. 계산기에는 200만원으로 잘라서 넣어 주세요.</p>

          <h2>근거 자료</h2>
          <ul>
            <li><a href="https://www.law.go.kr/법령/소득세법/제59조의4" target="_blank" rel="noopener noreferrer">소득세법 제59조의4 제2항</a> — 의료비 세액공제율과 총급여 3%·연 700만원 기준</li>
            <li><a href="https://www.law.go.kr/법령/소득세법시행령/제118조의5" target="_blank" rel="noopener noreferrer">소득세법 시행령 제118조의5</a> — 공제 대상 의료비, 안경 50만원, 산후조리원 200만원</li>
          </ul>
        </article>
      </div>
      <JsonLd data={[breadcrumbLd, appLd]} />
    </>
  );
}
