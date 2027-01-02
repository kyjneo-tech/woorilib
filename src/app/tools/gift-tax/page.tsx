import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { GiftTaxCalculator } from "@/components/tools/GiftTaxCalculator";
import { SITE } from "@/lib/site";

const path = "/tools/gift-tax";
const title = "증여세 계산기 2026, 부모·배우자 증여 공제 한도와 10년 합산 세액";
const description = "증여세는 (받은 재산 − 관계별 공제 한도)에 10~50% 세율을 곱해요. 부모 5,000만 원·배우자 6억 원 공제, 10년 합산, 혼인·출산 1억 공제까지 바로 계산하고 예시와 흔한 실수를 정리했어요.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: "website", url: `${SITE.url}${path}`, title, description, locale: "ko_KR" },
  twitter: { card: "summary", title, description },
};

const FAQ_ITEMS = [
  ["증여세는 누가 내나요?", "원칙적으로 재산을 받은 사람이 내요. 증여한 사람이 대신 내주면 그 세금도 다시 증여로 봐서 세금이 더 붙을 수 있어요."],
  ["10년 합산은 무슨 뜻인가요?", "같은 사람(부모는 부부를 한 사람으로 봐요)에게서 10년 안에 받은 증여는 합쳐서 계산해요. 공제 한도도 10년에 한 번만 쓸 수 있어요. 그래서 나눠서 줘도 10년 안에는 세금이 줄지 않아요."],
  ["언제까지 신고해야 하나요?", "증여받은 달의 말일부터 3개월 안에 신고·납부해요. 기한 안에 신고하면 산출세액의 3%를 깎아 줘요."],
  ["혼인·출산 공제는 어떻게 되나요?", "혼인신고일 전후 2년 이내, 또는 자녀 출생일부터 2년 이내에 직계존속에게 받은 증여는 기본공제 5천만 원과 별도로 최대 1억 원까지 더 공제돼요."],
];export default function GiftTaxPage() {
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
      { "@type": "ListItem", position: 3, name: "증여세 계산기", item: url },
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
            <span aria-current="page">증여세 계산기</span>
          </nav>
          <p className="eyebrow">2026년 · 연말 증여 계획 점검</p>
          <h1 className="tool-hero__title">{title}</h1>
          <p className="tool-hero__desc">{description}</p>
        </div>
      </section>

      <div className="wrap tool-wrap">
        <GiftTaxCalculator />
        <AdSlot slot="inArticleTop" label="계산기 아래 광고" />
        <article className="tool-doc prose">
          <h2>한 줄 답: (받은 재산 − 관계별 공제 한도)에 세율 10~50%</h2>
          <p>성인 자녀가 부모에게 현금 5,000만 원까지 받으면 10년 합산 기준으로 증여세가 0원이에요. 배우자에게는 6억 원까지 공제돼요. 한도를 넘은 금액부터 10%(1억 원 이하)에서 시작해 최대 50%까지 올라가요.</p>
          <table>
            <thead>
              <tr><th>내 상황</th><th>먼저 확인할 것</th></tr>
            </thead>
            <tbody>
              <tr><td>부모님께 목돈을 받아요</td><td>아버지·어머니를 한 사람으로 묶어 10년간 5,000만 원(미성년은 2,000만 원)이 공제 한도예요.</td></tr>
              <tr><td>결혼을 앞두고 있어요</td><td>혼인신고일 전후 2년 이내 직계존속 증여는 기본공제에 더해 최대 1억 원이 더 공제돼요.</td></tr>
              <tr><td>아이가 태어났어요</td><td>출생일부터 2년 이내 증여는 같은 1억 원 공제를 쓸 수 있어요. 혼인과 합쳐 평생 1억 원이에요.</td></tr>
              <tr><td>집 보증금·대출을 같이 받아요</td><td>빚을 넘겨받는 부담부증여는 빚을 뺀 금액으로 증여세를 계산하고, 빚 부분은 양도 문제가 따로 생길 수 있어요.</td></tr>
              <tr><td>나눠서 여러 번 받았어요</td><td>10년 안이면 전부 합쳐서 계산해요. 이미 낸 증여세는 빼 줘요.</td></tr>
            </tbody>
          </table>
          <h2>많이 하는 실수 3가지</h2>
          <ul>
            <li>해마다 5,000만 원씩 나눠 주면 괜찮다고 생각해요. 10년 합산이라 같은 사람에게서 받은 금액은 합쳐지고, 공제는 10년에 한 번만 써요.</li>
            <li>증여세를 대신 내 줘요. 대신 내 준 세금도 증여로 봐서 세금이 더 붙을 수 있어요.</li>
            <li>신고 기한을 넘겨요. 받은 달의 말일부터 3개월을 넘기면 신고세액공제 3%를 못 받고 가산세가 붙어요.</li>
          </ul>          <h2>계산 순서</h2>
          <ol>
            <li>증여재산가액 + 10년 안 같은 사람에게 받은 재산 − 같이 넘어온 빚</li>
            <li>− 증여재산공제(관계별 한도) − 혼인·출산 공제 = 과세표준</li>
            <li>과세표준 × 세율 − 누진공제 = 산출세액</li>
            <li>산출세액 − 전에 낸 증여세 = 납부할 세액, 기한 내 신고하면 여기서 3% 공제</li>
          </ol>
          <h2>세율표</h2>
          <table>
            <thead>
              <tr><th>과세표준</th><th>세율</th><th>누진공제</th></tr>
            </thead>
            <tbody>
              <tr><td>1억 원 이하</td><td>10%</td><td>없음</td></tr>
              <tr><td>1억 초과 ~ 5억 이하</td><td>20%</td><td>1,000만 원</td></tr>
              <tr><td>5억 초과 ~ 10억 이하</td><td>30%</td><td>6,000만 원</td></tr>
              <tr><td>10억 초과 ~ 30억 이하</td><td>40%</td><td>1억 6,000만 원</td></tr>
              <tr><td>30억 원 초과</td><td>50%</td><td>4억 6,000만 원</td></tr>
            </tbody>
          </table>
          <h2>관계별 증여재산공제 (10년간 합계 한도)</h2>
          <table>
            <thead>
              <tr><th>받는 사람 기준</th><th>공제 한도</th></tr>
            </thead>
            <tbody>
              <tr><td>배우자에게서</td><td>6억 원</td></tr>
              <tr><td>부모·조부모(직계존속)에게서</td><td>5,000만 원 (미성년 자녀는 2,000만 원)</td></tr>
              <tr><td>자녀·손주(직계비속)에게서</td><td>5,000만 원</td></tr>
              <tr><td>그 밖의 친족</td><td>1,000만 원</td></tr>
            </tbody>
          </table>
          <h2>계산 예시 1: 성인 자녀가 부모에게 1억 원 받을 때</h2>
          <p>
            1억 원에서 공제 5,000만 원을 빼면 과세표준은 5,000만 원이에요. 세율 10%라 산출세액은 500만 원이고,
            기한 안에 신고하면 3%인 15만 원을 깎아 485만 원을 내요.
          </p>
          <h2>계산 예시 2: 배우자에게 8억 원 받을 때</h2>
          <p>
            8억 원에서 배우자 공제 6억 원을 빼면 과세표준은 2억 원이에요. 2억 원 × 20% − 1,000만 원 = 3,000만 원이 산출세액이고,
            신고세액공제 90만 원을 빼면 2,910만 원이에요.
          </p>
          <h2>계산기를 쓸 때 알아 둘 점</h2>
          <ul>
            <li>부동산·주식은 증여일 시가로 평가해야 하고, 시가를 알기 어려우면 기준시가·감정가액 등 별도 규정이 적용돼요.</li>
            <li>가산세(신고 누락·지연), 창업자금·가업승계 특례, 재차 증여 시 세부 합산 규정은 반영하지 않은 어림값이에요.</li>
            <li>혼인·출산 공제는 요건(기간, 직계존속 증여)을 충족해야 하고, 혼인과 출산을 합쳐 평생 1억 원까지예요.</li>
            <li>세법은 자주 바뀌어서 신고 전에 국세청 안내를 꼭 확인해요.</li>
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
            <li><a href="https://www.law.go.kr/법령/상속세및증여세법/제26조" target="_blank" rel="noopener noreferrer">상속세 및 증여세법 제26조</a> — 증여세 세율과 과세표준</li>
            <li><a href="https://www.law.go.kr/법령/상속세및증여세법/제53조" target="_blank" rel="noopener noreferrer">상속세 및 증여세법 제53조</a> — 증여재산공제</li>
            <li><a href="https://www.law.go.kr/법령/상속세및증여세법/제69조" target="_blank" rel="noopener noreferrer">상속세 및 증여세법 제69조</a> — 신고·납부 기한과 신고세액공제</li>
            <li><a href="https://www.nts.go.kr" target="_blank" rel="noopener noreferrer">국세청</a> — 홈택스 증여세 신고 안내</li>
            <li>함께 보면 좋은 계산기: <Link href="/tools/inheritance-tax">상속세 계산기</Link> · <Link href="/tools/acquisition-tax">취득세 계산기</Link> · <Link href="/tools/broker-fee">부동산 중개수수료 계산기</Link> · <Link href="/tools/income-tax">종합소득세 계산기</Link></li>
          </ul>
                  <p>부동산을 팔 계획이라면 <Link href="/tools/capital-gains-tax">양도소득세 계산기</Link>에서 양도차익과 세금을 단계별로 어림해 볼 수 있어요.</p>
        </article>
      </div>
      <JsonLd data={[breadcrumbLd, appLd, faqLd]} />
    </>
  );
}

