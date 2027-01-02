import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { ComprehensivePropertyTaxCalculator } from "@/components/tools/ComprehensivePropertyTaxCalculator";
import { calcJongbu, RATES_3_PLUS, RATES_UP_TO_2 } from "@/lib/comprehensivePropertyTax";
import { SITE } from "@/lib/site";

const path = "/tools/comprehensive-property-tax";
const title = "2026 종합부동산세 계산기 — 종부세 공시가격별 세액, 1세대 1주택 12억 공제·고령자·장기보유 공제 반영";
const description =
  "공시가격 합계만 넣으면 공제금액(9억·12억), 과세표준(60%), 종부세, 1세대 1주택 고령자·장기보유 세액공제, 농어촌특별세까지 단계별로 계산해 줘요. 2026년 귀속분 계산 예시 10건과 세율표를 담았어요.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: "website", url: `${SITE.url}${path}`, title, description, locale: "ko_KR" },
  twitter: { card: "summary", title, description },
};

const won = new Intl.NumberFormat("ko-KR");
const w = (n: number) => `${won.format(n)}원`;
const eok = (n: number) => `${n / 100_000_000}억원`;

type Ex = { total: number; label: string; one: boolean; three: boolean; age: number; hold: number };
const examples: Ex[] = [
  { total: 1_400_000_000, label: "1세대 1주택 (50세, 3년)", one: true, three: false, age: 50, hold: 3 },
  { total: 1_600_000_000, label: "1세대 1주택 (50세, 3년)", one: true, three: false, age: 50, hold: 3 },
  { total: 2_000_000_000, label: "1세대 1주택 (66세, 12년)", one: true, three: false, age: 66, hold: 12 },
  { total: 3_000_000_000, label: "1세대 1주택 (72세, 16년)", one: true, three: false, age: 72, hold: 16 },
  { total: 1_200_000_000, label: "2주택 이하", one: false, three: false, age: 50, hold: 3 },
  { total: 1_500_000_000, label: "2주택 이하", one: false, three: false, age: 50, hold: 3 },
  { total: 2_000_000_000, label: "2주택 이하", one: false, three: false, age: 50, hold: 3 },
  { total: 3_000_000_000, label: "2주택 이하", one: false, three: false, age: 50, hold: 3 },
  { total: 1_500_000_000, label: "3주택 이상", one: false, three: true, age: 50, hold: 3 },
  { total: 3_000_000_000, label: "3주택 이상", one: false, three: true, age: 50, hold: 3 },
];

const bracketLabel = (i: number, list: { upTo: number }[]) => {
  const lo = i === 0 ? 0 : list[i - 1].upTo;
  const hi = list[i].upTo;
  return hi === Infinity ? `${eok(lo)} 초과` : i === 0 ? `${eok(hi)} 이하` : `${eok(lo)} 초과 ${eok(hi)} 이하`;
};

export default function ComprehensivePropertyTaxToolPage() {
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
      { "@type": "ListItem", position: 3, name: "종합부동산세 계산기", item: url },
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
            <span aria-current="page">종합부동산세 계산기</span>
          </nav>
          <p className="eyebrow">2026년 부동산 · 보유세 도구</p>
          <h1 className="tool-hero__title">{title}</h1>
          <p className="tool-hero__desc">{description}</p>
        </div>
      </section>

      <div className="wrap tool-wrap">
        <ComprehensivePropertyTaxCalculator />
        <AdSlot slot="inArticleTop" label="계산기 아래 광고" />
        <article className="tool-doc prose">
          <h2>한 줄 답: 공시가격 16억 1세대 1주택이면 종부세 120만원</h2>
          <p>
            1세대 1주택자가 공시가격 16억원 집 한 채만 갖고 있다면, (16억 − 12억) × 60% = 2억 4천만원이 과세표준이에요. 여기에 0.5%를 곱하면 종부세 120만원이고, 농어촌특별세 24만원을 더한 144만원이 고지서 기준이에요(재산세 공제 전, 60세 미만 기준). 아래 계산기에 본인 숫자를 넣어 보세요.
          </p>
          <h2>종부세는 이렇게 계산해요</h2>
          <p>
            종합부동산세는 &quot;전국에 가진 주택 공시가격을 전부 더한 금액&quot;이 기준선을 넘을 때만 내는 세금이에요. 재산세가 집마다 붙는다면, 종부세는 사람 한 명 앞으로 합쳐서 붙어요. 매년 6월 1일 기준으로 정하고 12월 1일~15일에 내요.
          </p>
          <ol className="tool-steps">
            <li>공시가격 합계에서 9억원(1세대 1주택자는 12억원)을 빼요.</li>
            <li>남은 금액에 공정시장가액비율 60%를 곱해 과세표준을 구해요.</li>
            <li>과세표준에 누진세율을 곱하고 누진공제액을 빼서 산출세액을 구해요.</li>
            <li>같은 집에 이미 부과된 재산세 중 겹치는 부분(공제할 재산세액)을 빼요.</li>
            <li>1세대 1주택자라면 나이별·보유기간별 세액공제를 합쳐 최대 80%까지 빼요.</li>
            <li>남은 종부세의 20%를 농어촌특별세로 더해요.</li>
          </ol>
          <h2>종부세 세율표 (2026년 귀속분, 개인)</h2>
          <p>2주택 이하(1세대 1주택 포함)는 아래 세율을 써요.</p>
          <table>
            <thead>
              <tr><th>과세표준</th><th>세율</th><th>누진공제액</th></tr>
            </thead>
            <tbody>
              {RATES_UP_TO_2.map((b, i) => (
                <tr key={b.upTo}><td>{bracketLabel(i, RATES_UP_TO_2)}</td><td>{(b.rate * 100).toFixed(1)}%</td><td>{w(b.deduction)}</td></tr>
              ))}
            </tbody>
          </table>
          <p>3주택 이상을 가진 개인은 아래 중과세율을 써요.</p>
          <table>
            <thead>
              <tr><th>과세표준</th><th>세율</th><th>누진공제액</th></tr>
            </thead>
            <tbody>
              {RATES_3_PLUS.map((b, i) => (
                <tr key={b.upTo}><td>{bracketLabel(i, RATES_3_PLUS)}</td><td>{(b.rate * 100).toFixed(1)}%</td><td>{w(b.deduction)}</td></tr>
              ))}
            </tbody>
          </table>
          <p>
            세율표 숫자는 국세청 종합부동산세 신고서 서식의 세율표와 종합부동산세법 제9조 조문 표를 대조했어요. 3억원 초과 6억원 이하 구간은 &quot;150만원 + 3억원 초과분의 0.7%&quot;인데, 누진공제 방식으로 풀면 &quot;과세표준 × 0.7% − 60만원&quot;으로 같은 값이에요.
          </p>
          <h2>1세대 1주택자 세액공제표</h2>
          <table>
            <thead>
              <tr><th>구분</th><th>조건</th><th>공제율</th></tr>
            </thead>
            <tbody>
              <tr><td rowSpan={3}>나이</td><td>만 60세 이상 65세 미만</td><td>20%</td></tr>
              <tr><td>만 65세 이상 70세 미만</td><td>30%</td></tr>
              <tr><td>만 70세 이상</td><td>40%</td></tr>
              <tr><td rowSpan={3}>보유기간</td><td>5년 이상 10년 미만</td><td>20%</td></tr>
              <tr><td>10년 이상 15년 미만</td><td>40%</td></tr>
              <tr><td>15년 이상</td><td>50%</td></tr>
            </tbody>
          </table>
          <p>
            나이 공제와 보유기간 공제는 합칠 수 있고, 합계는 80%까지예요. 예를 들어 만 72세에 15년 보유하면 40% + 50% = 90%지만 80%만 공제돼요.
          </p>
          <h2>계산 예시 10건 (재산세 공제 전)</h2>
          <table>
            <thead>
              <tr><th>공시가격 합계</th><th>구분</th><th>과세표준</th><th>산출세액</th><th>세액공제</th><th>종부세</th><th>농특세</th><th>합계</th></tr>
            </thead>
            <tbody>
              {examples.map((e, i) => {
                const r = calcJongbu({ total: e.total, oneHouse: e.one, threePlus: e.three, age: e.age, holdYears: e.hold, propertyTaxCredit: 0 });
                return (
                  <tr key={i}>
                    <td>{eok(e.total)}</td>
                    <td>{e.label}</td>
                    <td>{w(r.base)}</td>
                    <td>{w(r.gross)}</td>
                    <td>{w(r.creditAmount)}</td>
                    <td>{w(r.jongbu)}</td>
                    <td>{w(r.nongteuk)}</td>
                    <td>{w(r.total)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p>
            표는 &quot;공제할 재산세액&quot;을 0원으로 둔 값이라서, 실제 고지서 종부세는 이보다 적어요. 같은 공시가격 15억원이어도 1세대 1주택이면 공제금액이 12억원이라 종부세가 90만원인데, 2주택 이하라면 9억원만 빼서 192만원이 나와요. 집 한 채와 두 채의 차이가 공제금액 3억원에서 시작된다는 점이 가장 중요해요.
          </p>
          <h2>납부 일정과 분납</h2>
          <ul>
            <li>과세기준일은 6월 1일이에요. 이 날 집을 가진 사람이 그해 종부세를 내요.</li>
            <li>납부기간은 12월 1일~12월 15일이에요. 국세청이 고지서를 보내고, 원하면 직접 신고·납부도 할 수 있어요.</li>
            <li>납부할 종부세가 250만원을 넘으면 6개월 이내에 나눠 낼 수 있어요. 250만원 초과 500만원 이하는 250만원 초과분을, 500만원 초과는 세액의 50% 이하를 분납해요.</li>
            <li>농어촌특별세는 납부할 종부세액의 20%예요. 고지서 합계에는 둘이 같이 찍혀요.</li>
          </ul>
          <h2>계산기를 쓸 때 알아 둘 점</h2>
          <ul>
            <li>이 계산기는 2026년 귀속분(2026년 6월 1일 기준, 12월 납부) 법령 기준이에요. 2026년 12월 22일에 종합부동산세법이 개정돼 2027년 납세의무분부터 세율·1세대 1주택 공제 방식이 달라지는 내용이 있어요. 2027년분 계산은 반영하지 않았으니, 시행 후 새 기준을 확인해야 해요.</li>
            <li>공제할 재산세액은 집 수, 공시가격, 지역마다 달라서 계산기에 직접 입력하게 했어요. 고지서 또는 홈택스에서 확인하세요.</li>
            <li>세부담상한, 합산배제 임대주택, 공동명의 1주택 특례, 법인, 토지분 종부세는 계산에 넣지 않았어요.</li>
            <li>1세대 1주택 해당 여부는 세대 구성, 상속·일시적 2주택 같은 예외 규정에 따라 달라요. 헷갈리면 관할 세무서에 확인하세요.</li>
            <li>재산세 자체는 <Link href="/tools/property-tax">주택 재산세 계산기</Link>로, 집을 팔 때 세금은 <Link href="/tools/capital-gains-tax">양도소득세 계산기</Link>로 나눠서 확인해요.</li>
            <li>집을 살 때는 <Link href="/tools/acquisition-tax">취득세 계산기</Link>, 가족에게 넘길 때는 <Link href="/tools/gift-tax">증여세 계산기</Link>, 상속받을 때는 <Link href="/tools/inheritance-tax">상속세 계산기</Link>가 있어요. 임대 수입이 있으면 <Link href="/tools/income-tax">종합소득세 계산기</Link>도 같이 보세요.</li>
          </ul>
          <h2>자주 묻는 질문</h2>
          <h3>종부세는 공시가격이 얼마부터 내나요?</h3>
          <p>1세대 1주택자는 공시가격 합계가 12억원을 넘을 때, 그 밖의 개인은 9억원을 넘을 때부터 내요. 법인이 가진 주택은 공제금액이 0원이에요.</p>
          <h3>종부세와 재산세는 이중 부과인가요?</h3>
          <p>둘 다 내지만, 같은 과세표준 부분에 이미 부과된 재산세는 종부세에서 빼 줘요(종합부동산세법 제9조 제3항). 그래서 고지서에 &quot;공제할 재산세액&quot;이 따로 적혀요.</p>
          <h3>농어촌특별세는 꼭 내야 하나요?</h3>
          <p>네. 종합부동산세액의 20%를 농어촌특별세로 함께 내요(농어촌특별세법 제5조). 고지서에는 종부세와 합쳐진 금액으로 안내돼요.</p>
          <h3>부부 공동명의면 어떻게 계산하나요?</h3>
          <p>공동명의는 지분별로 각자 납세의무자가 돼서 따로 계산하는 게 기본이에요. 그래서 계산기에는 내 지분만큼의 공시가격을 넣으세요. 1주택 공동명의에 대한 별도 특례가 있어 실제 세액은 달라질 수 있는데, 이 계산기에는 넣지 않았어요. 신청 조건은 관할 세무서나 국세청 안내에서 확인하세요.</p>
          <h2>근거 자료</h2>
          <ul>
            <li><a href="https://www.law.go.kr/법령/종합부동산세법/제8조" target="_blank" rel="noopener noreferrer">종합부동산세법 제8조(과세표준)</a> — 9억원·12억원 공제, 공정시장가액비율 60~100% 범위</li>
            <li><a href="https://www.law.go.kr/법령/종합부동산세법/제9조" target="_blank" rel="noopener noreferrer">종합부동산세법 제9조(세율 및 세액)</a> — 세율표, 재산세 공제, 1세대 1주택 세액공제</li>
            <li><a href="https://www.law.go.kr/법령/종합부동산세법/제16조" target="_blank" rel="noopener noreferrer">종합부동산세법 제16조(부과·징수)</a> — 12월 1일~15일 납부</li>
            <li><a href="https://www.law.go.kr/법령/농어촌특별세법/제5조" target="_blank" rel="noopener noreferrer">농어촌특별세법 제5조</a> — 종합부동산세액의 20%</li>
            <li><a href="https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?cntntsId=7734&mi=2357" target="_blank" rel="noopener noreferrer">국세청 종합부동산세 안내(납부·분납)</a></li>
            <li><a href="https://www.nts.go.kr/nts/na/ntt/selectNttInfo.do?nttSn=1356421" target="_blank" rel="noopener noreferrer">국세청 보도참고자료 「2026년 종합부동산세, 12월 15일까지 납부하세요」(2026.11.26.)</a></li>
          </ul>
        </article>
      </div>
      <JsonLd data={[breadcrumbLd, appLd]} />
    </>
  );
}
