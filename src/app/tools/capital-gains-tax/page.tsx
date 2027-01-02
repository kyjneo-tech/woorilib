import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { CapitalGainsTaxCalculator } from "@/components/tools/CapitalGainsTaxCalculator";
import { SITE } from "@/lib/site";

const path = "/tools/capital-gains-tax";
const title = "2026 양도소득세 계산기 — 부동산 양도세, 장기보유특별공제·1세대 1주택 12억 비과세 반영";
const description =
  "양도가액·취득가액과 취득일·양도일을 넣으면 양도차익, 장기보유특별공제, 기본공제, 과세표준, 양도세와 지방소득세를 단계별로 계산해 줘요. 1세대 1주택 12억원 초과분과 보유기간별 세율, 계산 예시 8건을 담았어요.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: "website", url: `${SITE.url}${path}`, title, description, locale: "ko_KR" },
  twitter: { card: "summary", title, description },
};

export default function CapitalGainsTaxToolPage() {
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
      { "@type": "ListItem", position: 3, name: "양도소득세 계산기", item: url },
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
            <span aria-current="page">양도소득세 계산기</span>
          </nav>
          <p className="eyebrow">2026년 부동산 · 양도세 도구</p>
          <h1 className="tool-hero__title">{title}</h1>
          <p className="tool-hero__desc">{description}</p>
        </div>
      </section>

      <div className="wrap tool-wrap">
        <CapitalGainsTaxCalculator />
        <AdSlot slot="inArticleTop" label="계산기 아래 광고" />
        <article className="tool-doc prose">
          <h2>양도소득세는 이렇게 계산해요</h2>
          <p>
            집이나 땅을 팔아 이익이 생기면 그 이익에 세금을 매겨요. 판 가격에서 산 가격과 비용을 빼는 데서 시작해서, 오래 가진 사람에게는 공제를 더 주는 구조예요.
          </p>
          <ol className="tool-steps">
            <li>양도가액에서 취득가액과 기타 필요경비를 빼서 양도차익을 구해요.</li>
            <li>3년 이상 보유했다면 양도차익에 장기보유특별공제율을 곱해 빼요. 이게 양도소득금액이에요.</li>
            <li>연 250만원 기본공제를 빼면 과세표준이에요.</li>
            <li>과세표준에 세율을 곱해 양도소득세를 구해요. 2년 이상 보유한 경우는 종합소득세와 같은 기본세율(6~45%)이고, 짧게 보유하면 단일세율이 붙어요.</li>
            <li>양도소득세의 10%인 지방소득세가 따로 붙어요.</li>
          </ol>
          <h2>보유기간별 세율</h2>
          <table>
            <thead>
              <tr><th>보유기간</th><th>주택</th><th>주택 외 토지·건물</th></tr>
            </thead>
            <tbody>
              <tr><td>1년 미만</td><td>70%</td><td>50%</td></tr>
              <tr><td>1년 이상 2년 미만</td><td>60%</td><td>40%</td></tr>
              <tr><td>2년 이상</td><td>기본세율 6~45%</td><td>기본세율 6~45%</td></tr>
            </tbody>
          </table>
          <p>이 계산기는 다주택 중과세율과 비사업용 토지 추가 세율을 넣지 않았어요. 해당되면 실제 세금이 더 커질 수 있어요.</p>
          <h2>장기보유특별공제율</h2>
          <table>
            <thead>
              <tr><th>보유기간</th><th>일반(표1)</th><th>1세대 1주택 보유분(표2)</th><th>1세대 1주택 거주분(표2)</th></tr>
            </thead>
            <tbody>
              <tr><td>2년 이상 3년 미만</td><td>없음</td><td>없음</td><td>8% (보유 3년 이상일 때)</td></tr>
              <tr><td>3년 이상</td><td>6%</td><td>12%</td><td>12%</td></tr>
              <tr><td>5년 이상</td><td>10%</td><td>20%</td><td>20%</td></tr>
              <tr><td>7년 이상</td><td>14%</td><td>28%</td><td>28%</td></tr>
              <tr><td>10년 이상</td><td>20%</td><td>40%</td><td>40%</td></tr>
              <tr><td>15년 이상</td><td>30%</td><td>40%</td><td>40%</td></tr>
            </tbody>
          </table>
          <p>일반 공제는 3년부터 매년 2%포인트씩 늘어 15년에 30%까지예요. 1세대 1주택은 보유와 거주 공제를 각각 계산해 더하고, 보유 10년·거주 10년이면 80%까지 받아요. 거주기간이 2년 미만이면 일반 표를 적용해요.</p>
          <h2>1세대 1주택 12억원 기준</h2>
          <p>
            1세대 1주택 비과세 요건을 채워도 양도가액이 12억원을 넘는 고가주택은 전체가 비과세가 아니에요. 양도차익 중 12억원을 넘는 비율만큼만 과세해요. 예를 들어 15억원에 팔았다면 양도차익의 (15억−12억)÷15억, 즉 20%에만 세금을 매겨요. 장기보유특별공제도 그 과세 부분에 곱해요.
          </p>
          <h2>양도 예시 8건</h2>
          <table>
            <thead>
              <tr><th>상황</th><th>양도차익</th><th>장기보유특별공제</th><th>과세표준</th><th>소득세</th><th>지방소득세</th></tr>
            </thead>
            <tbody>
              <tr><td>주택 5억 / 취득 3억 5,000만 / 3년 보유</td><td>1억 5,000만원</td><td>6%</td><td>1억 3,850만원</td><td>33,035,000원</td><td>3,303,500원</td></tr>
              <tr><td>주택 5억 / 취득 3억 / 7년 보유</td><td>2억원</td><td>14%</td><td>1억 6,950만원</td><td>44,470,000원</td><td>4,447,000원</td></tr>
              <tr><td>주택 8억 / 취득 4억 / 15년 보유</td><td>4억원</td><td>30%</td><td>2억 7,750만원</td><td>85,510,000원</td><td>8,551,000원</td></tr>
              <tr><td>주택 6억 / 취득 5억 / 1년 6개월 보유</td><td>1억원</td><td>없음</td><td>9,750만원</td><td>58,500,000원 (60%)</td><td>5,850,000원</td></tr>
              <tr><td>토지 3억 / 취득 2억 / 6개월 보유</td><td>1억원</td><td>없음</td><td>9,750만원</td><td>48,750,000원 (50%)</td><td>4,875,000원</td></tr>
              <tr><td>1세대 1주택 10억 / 취득 5억 / 8년 보유</td><td>5억원</td><td>-</td><td>비과세</td><td>0원</td><td>0원</td></tr>
              <tr><td>1세대 1주택 15억 / 취득 8억 / 10년 보유·10년 거주</td><td>7억원 (과세분 1억 4,000만원)</td><td>80%</td><td>2,550만원</td><td>2,565,000원</td><td>256,500원</td></tr>
              <tr><td>1세대 1주택 20억 / 취득 10억 / 5년 보유·3년 거주</td><td>10억원 (과세분 4억원)</td><td>32%</td><td>2억 6,950만원</td><td>82,470,000원</td><td>8,247,000원</td></tr>
            </tbody>
          </table>
          <p>
            표의 값은 계산기와 같은 식으로 맞췄고 기타 필요경비는 0원으로 뒀어요. 같은 5억원짜리 집도 1년 6개월 만에 팔면 세율 60%가 붙고 7년 이상 보유하면 기본세율에 공제까지 받아서 세금이 크게 달라요. 1세대 1주택은 보유기간과 거주기간이 길수록 공제율이 높아져, 같은 15억원이라도 10년 거주와 3년 거주의 세금 차이가 커요.
          </p>
          <h2>계산기를 쓸 때 알아 둘 점</h2>
          <ul>
            <li>기타 필요경비에는 중개수수료, 취득세, 영수증이 있는 샷시·확장 같은 자본적 지출이 들어가요. 월세 집 수리비나 도배·장판은 대부분 빠져요. <Link href="/tools/acquisition-tax">취득세 계산기</Link>로 살 때 낸 취득세를, <Link href="/tools/broker-fee">중개보수 계산기</Link>로 중개수수료를 확인할 수 있어요.</li>
            <li>1세대 1주택 비과세 요건(보유·거주 기간, 주택 수)은 직접 확인해야 해요. 이 계산기는 &quot;충족&quot;이라고 고르면 12억원까지 비과세로 계산해요.</li>
            <li>양도일·취득일은 계약일이 아니라 원칙적으로 대금을 다 치른 잔금일이에요(잔금 전에 등기했다면 등기접수일). 보유기간이 하루 차이로 세율을 가르는 경우가 있어서 경계일에는 세무서에서 확인해요. 법령은 개정될 수 있으니 양도일 기준으로 시행 중인 내용을 한 번 더 확인해요.</li>
            <li>같은 해에 두 건 이상 팔면 기본공제 250만원은 한 번만 받아요. 이 계산기는 한 건 기준이에요.</li>
            <li>가족에게 증여받은 집을 팔 때 세금이 달라지는 경우는 <Link href="/tools/gift-tax">증여세 계산기</Link>와 함께 따져 보세요. 상속받은 집을 팔 때는 <Link href="/tools/inheritance-tax">상속세 계산기</Link>로 상속 단계 세금도 확인해요. 집을 계속 갖고 있는 동안 내는 보유세는 <Link href="/tools/property-tax">재산세 계산기</Link>와 <Link href="/tools/comprehensive-property-tax">종합부동산세 계산기</Link>로 확인해요.</li>
            <li>양도소득세가 아닌 다른 소득이 있어 종합소득세를 내야 한다면 <Link href="/tools/income-tax">종합소득세 계산기</Link>로 따로 계산해요.</li>
          </ul>
          <h2>자주 묻는 질문</h2>
          <h3>양도소득세는 언제까지 신고하나요?</h3>
          <p>토지·건물을 팔았다면 양도일이 속하는 달의 말일부터 2개월 안에 예정신고·납부해요(소득세법 제105조). 예를 들어 3월에 팔았다면 5월 31일까지예요. 기한이 주말·공휴일이면 다음 날로 넘어가요. 예정신고를 못 했다면 다음 해 5월에 확정신고를 해요.</p>
          <h3>1세대 1주택이면 세금이 아예 없나요?</h3>
          <p>비과세 요건을 채우고 양도가액이 12억원 이하이면 없어요. 12억원을 넘으면 초과분에 해당하는 양도차익만 과세돼요.</p>
          <h3>3년을 못 채우면 장기보유특별공제는 없나요?</h3>
          <p>네, 보유기간이 3년 미만이면 공제를 받지 못해요. 1~2년 보유한 주택은 세율도 60%라서 가능하면 보유기간을 확인하고 파는 날짜를 정하는 게 좋아요.</p>
          <h3>필요경비를 넣지 않아도 되나요?</h3>
          <p>넣지 않으면 계산은 되지만 세금이 실제보다 크게 나와요. 영수증과 계약서가 있는 비용은 챙겨서 넣어요.</p>
          <h2>근거 자료</h2>
          <ul>
            <li><a href="https://www.law.go.kr/법령/소득세법/제89조" target="_blank" rel="noopener noreferrer">소득세법 제89조(비과세 양도소득)</a> — 1세대 1주택과 12억원 고가주택 기준</li>
            <li><a href="https://www.law.go.kr/법령/소득세법/제95조" target="_blank" rel="noopener noreferrer">소득세법 제95조(양도소득금액과 장기보유 특별공제액)</a> — 표1·표2 공제율</li>
            <li><a href="https://www.law.go.kr/법령/소득세법/제103조" target="_blank" rel="noopener noreferrer">소득세법 제103조(양도소득 기본공제)</a> — 연 250만원</li>
            <li><a href="https://www.law.go.kr/법령/소득세법/제104조" target="_blank" rel="noopener noreferrer">소득세법 제104조(양도소득세의 세율)</a> — 보유기간별 세율</li>
            <li><a href="https://www.nts.go.kr" target="_blank" rel="noopener noreferrer">국세청 양도소득세 안내</a></li>
          </ul>
        </article>
      </div>
      <JsonLd data={[breadcrumbLd, appLd]} />
    </>
  );
}