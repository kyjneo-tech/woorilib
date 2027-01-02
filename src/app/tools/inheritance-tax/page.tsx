import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { InheritanceTaxCalculator } from "@/components/tools/InheritanceTaxCalculator";
import { calcInheritance, INHERITANCE_RATES, type SpouseMode } from "@/lib/inheritanceTax";
import { SITE } from "@/lib/site";

const path = "/tools/inheritance-tax";
const title = "2027 상속세 계산기 — 일괄공제 5억·배우자공제·금융재산공제 반영, 상속재산별 세액 예시";
const description =
  "상속재산과 자녀 수, 배우자 상속 여부만 넣으면 일괄공제 5억원, 배우자 상속공제(5억~30억원), 금융재산공제를 반영해 과세표준과 상속세를 단계별로 계산해 줘요. 재산 규모별 예시 8건과 세율표를 담았어요.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: "website", url: `${SITE.url}${path}`, title, description, locale: "ko_KR" },
  twitter: { card: "summary", title, description },
};

const won = new Intl.NumberFormat("ko-KR");
const w = (n: number) => `${won.format(n)}원`;
const eok = (n: number) => `${Number((n / 100_000_000).toFixed(2))}억원`;

type Ex = { label: string; estate: number; kids: number; mode: SpouseMode; share: number; fin: number };
const examples: Ex[] = [
  { label: "배우자 없음, 자녀 2명", estate: 500_000_000, kids: 2, mode: "none", share: 0, fin: 0 },
  { label: "배우자 없음, 자녀 2명", estate: 1_000_000_000, kids: 2, mode: "none", share: 0, fin: 0 },
  { label: "배우자 없음, 자녀 2명, 금융재산 3억", estate: 2_000_000_000, kids: 2, mode: "none", share: 0, fin: 300_000_000 },
  { label: "배우자 없음, 자녀 3명", estate: 5_000_000_000, kids: 3, mode: "none", share: 0, fin: 0 },
  { label: "배우자+자녀 2명, 배우자 5억 미만 상속", estate: 1_000_000_000, kids: 2, mode: "with", share: 300_000_000, fin: 0 },
  { label: "배우자+자녀 2명, 배우자 6억 상속", estate: 1_500_000_000, kids: 2, mode: "with", share: 600_000_000, fin: 0 },
  { label: "배우자+자녀 2명, 배우자 법정상속분만큼", estate: 2_000_000_000, kids: 2, mode: "with", share: 857_142_857, fin: 0 },
  { label: "배우자+자녀 2명, 배우자 법정상속분만큼", estate: 3_000_000_000, kids: 2, mode: "with", share: 1_285_714_285, fin: 0 },
];

export default function InheritanceTaxToolPage() {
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
      { "@type": "ListItem", position: 3, name: "상속세 계산기", item: url },
    ],
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      { "@type": "Question", name: "상속세는 얼마까지 안 내나요?", acceptedAnswer: { "@type": "Answer", text: "배우자가 없으면 일괄공제 5억원까지, 배우자가 있고 자녀와 함께 상속하면 일괄공제 5억원에 배우자 상속공제 최소 5억원을 더해 보통 10억원까지 낼 세금이 없어요." } },
      { "@type": "Question", name: "일괄공제와 기초공제는 둘 다 받나요?", acceptedAnswer: { "@type": "Answer", text: "아니요. 기초공제 2억원과 그 밖의 인적공제를 합친 금액과 일괄공제 5억원 중 큰 금액 하나만 받아요." } },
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
            <span aria-current="page">상속세 계산기</span>
          </nav>
          <p className="eyebrow">2027년 부동산 · 상속 도구</p>
          <h1 className="tool-hero__title">{title}</h1>
          <p className="tool-hero__desc">{description}</p>
        </div>
      </section>

      <div className="wrap tool-wrap">
        <InheritanceTaxCalculator />
        <AdSlot slot="inArticleTop" label="계산기 아래 광고" />
        <article className="tool-doc prose">
          <h2>한 줄 답: 자녀와 배우자가 함께 상속하면 10억원까지, 배우자가 없으면 5억원까지 세금이 없어요</h2>
          <p>
            상속세는 &quot;받은 재산 전체&quot;가 아니라 &quot;재산에서 공제를 뺀 금액&quot;에 붙어요. 배우자가 없으면 일괄공제 5억원을 빼고, 배우자가 있으면 여기에 배우자 상속공제 최소 5억원이 더해져요. 그래서 재산이 10억원이어도 배우자와 자녀가 함께 상속하면 낼 세금이 0원이 될 수 있어요. 아래 계산기에 본인 숫자를 넣어 보세요.
          </p>
          <h2>상속세는 이렇게 계산해요</h2>
          <ol className="tool-steps">
            <li>상속재산 평가액에 10년 안(상속인) 또는 5년 안(그 밖의 사람)에 미리 준 재산을 더하고, 공과금·장례비·채무를 빼요. 이게 상속세 과세가액이에요.</li>
            <li>기초공제 2억원과 자녀공제(1명당 5천만원)를 더한 금액과 일괄공제 5억원 중 큰 금액을 빼요. 둘을 같이 받을 수는 없어요.</li>
            <li>배우자가 있으면 배우자 상속공제를 빼요. 최소 5억원, 최대 30억원이에요.</li>
            <li>순금융재산이 있으면 금융재산 상속공제(최대 2억원)를 빼요.</li>
            <li>남은 금액이 과세표준이고, 아래 세율표(10~50%)를 적용하면 산출세액이 나와요.</li>
          </ol>
          <h2>상속세 세율표</h2>
          <table>
            <thead>
              <tr><th>과세표준</th><th>세율</th><th>누진공제액</th></tr>
            </thead>
            <tbody>
              {INHERITANCE_RATES.map((b, i) => {
                const lo = i === 0 ? 0 : INHERITANCE_RATES[i - 1].upTo;
                const label = b.upTo === Infinity ? `${eok(lo)} 초과` : i === 0 ? `${eok(b.upTo)} 이하` : `${eok(lo)} 초과 ${eok(b.upTo)} 이하`;
                return (
                  <tr key={b.upTo}><td>{label}</td><td>{Math.round(b.rate * 100)}%</td><td>{w(b.deduction)}</td></tr>
                );
              })}
            </tbody>
          </table>
          <p>
            세율은 상속세 및 증여세법 제26조 표를 확인했고, 누진공제액은 &quot;1억원 + 1억원 초과분 20%&quot; 같은 조문 표를 풀어서 계산한 값이에요. 예를 들어 5억원 초과 10억원 이하는 &quot;9천만원 + 5억원 초과분의 30%&quot;인데, &quot;과세표준 × 30% − 6천만원&quot;으로 풀어도 같은 값이에요.
          </p>
          <h2>공제 한눈에 보기</h2>
          <table>
            <thead>
              <tr><th>공제</th><th>금액</th><th>알아 둘 점</th></tr>
            </thead>
            <tbody>
              <tr><td>기초공제</td><td>2억원</td><td>제18조. 일괄공제와 택일해요.</td></tr>
              <tr><td>자녀공제</td><td>자녀 1명당 5천만원</td><td>제20조. 태아도 포함돼요.</td></tr>
              <tr><td>일괄공제</td><td>5억원</td><td>제21조. 기초·인적공제 합계와 비교해 큰 금액이에요. 배우자 혼자 상속하면 못 써요.</td></tr>
              <tr><td>배우자 상속공제</td><td>5억원~30억원</td><td>제19조. 실제 상속액이 5억원 미만이면 5억원, 이상이면 실제 상속액(법정상속분 한도·30억원 중 작은 금액까지)이에요.</td></tr>
              <tr><td>금융재산 상속공제</td><td>순금융재산의 20% (2천만원~2억원)</td><td>제22조. 순금융재산 2천만원 이하면 전액이에요.</td></tr>
            </tbody>
          </table>
          <h2>계산 예시 8건</h2>
          <table>
            <thead>
              <tr><th>구분</th><th>상속재산</th><th>공제 합계</th><th>과세표준</th><th>상속세</th></tr>
            </thead>
            <tbody>
              {examples.map((e, i) => {
                const r = calcInheritance({ estate: e.estate, priorGift: 0, debt: 0, netFinancial: e.fin, children: e.kids, spouse: e.mode, spouseShare: e.share });
                return (
                  <tr key={i}>
                    <td>{e.label}</td>
                    <td>{eok(e.estate)}</td>
                    <td>{w(r.totalDeduction)}</td>
                    <td>{w(r.base)}</td>
                    <td>{w(r.tax)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p>
            같은 재산 10억원이어도 배우자 없이 자녀 2명이 받으면 9천만원, 배우자가 함께 받으면 0원이에요. 배우자 상속공제가 그만큼 크기 때문이에요. 다만 배우자 공제는 신고기한 다음 날부터 9개월 안에 재산을 실제로 나눠 신고해야 받을 수 있어요. 배우자에게 많이 몰아 주면 당장은 세금이 줄지만, 나중에 배우자가 돌아가실 때 그 재산에 다시 상속세가 붙는다는 점도 같이 봐야 해요.
          </p>
          <h2>2027년에 바뀐 점과 그대로인 점</h2>
          <p>
            2026년 12월 22일 공포된 개정법(법률 제22150호)은 2027년 1월 1일부터 시행돼요. 공개된 해설 자료를 보면 일괄공제 5억원, 배우자공제 5억~30억원, 세율 10~50%는 바뀌지 않았고, 가업상속공제 개편은 2027년 7월 1일 이후 상속분부터, 저PBR 상장주식 평가 특례는 2028년 1월 1일 이후부터 적용돼요. 그래서 일반 가정이 이 계산기를 쓰는 데는 영향이 없어요.
          </p>
          <h2>계산기를 쓸 때 알아 둘 점</h2>
          <ul>
            <li>이 계산기는 자녀공제만 반영해요. 상속인·동거가족 중 미성년자, 65세 이상, 장애인 인적공제는 넣지 않았어요. 해당되면 실제 공제가 더 커요.</li>
            <li>배우자 상속공제 한도는 (상속재산 + 사전증여 − 채무) × 배우자 법정상속분(배우자 1.5 : 자녀 1인당 1)으로 어림해요. 배우자가 미리 받은 증여, 상속인이 아닌 수유자, 상속 포기는 반영하지 않았어요.</li>
            <li>동거주택 상속공제, 가업·영농 상속공제, 공제 종합한도, 신고세액공제, 재난 손실공제, 연부연납·물납은 넣지 않았어요.</li>
            <li>상속재산 평가는 시가, 공시가격, 감정평가 등 방법에 따라 달라요. 계산기는 평가된 금액을 넣는다고 보고 계산해요.</li>
            <li>상속세 신고기한은 사망일이 속하는 달의 말일부터 6개월이에요. 기한을 넘기면 일괄공제 5억원만 받을 수 있는 등 불이익이 있어요.</li>
            <li>재산을 미리 나눠 주는 걸 고민하면 <Link href="/tools/gift-tax">증여세 계산기</Link>와 같이 비교해 보세요. 부동산을 물려받은 뒤 팔 때는 <Link href="/tools/capital-gains-tax">양도소득세 계산기</Link>, 물려받은 집의 보유세는 <Link href="/tools/property-tax">재산세 계산기</Link>와 <Link href="/tools/comprehensive-property-tax">종합부동산세 계산기</Link>로 확인해요.</li>
          </ul>
          <h2>자주 묻는 질문</h2>
          <h3>상속세는 얼마까지 안 내나요?</h3>
          <p>배우자가 없으면 일괄공제 5억원까지 내지 않아요. 배우자가 있고 자녀와 함께 상속하면 일괄공제 5억원에 배우자 상속공제 최소 5억원이 더해져 보통 10억원까지 낼 세금이 없어요. 금융재산이 있으면 금융재산공제만큼 더 넉넉해져요.</p>
          <h3>일괄공제와 기초공제는 둘 다 받나요?</h3>
          <p>아니요. 기초공제 2억원과 그 밖의 인적공제를 합친 금액과 일괄공제 5억원 중 큰 금액 하나만 받아요. 자녀가 많아서 기초공제와 자녀공제 합계가 5억원을 넘을 때만 그 합계를 써요(자녀 7명 이상).</p>
          <h3>배우자가 혼자 상속하면 일괄공제를 못 받나요?</h3>
          <p>네. 배우자가 단독으로 상속하면 일괄공제를 쓸 수 없고 기초공제와 그 밖의 인적공제 합계만 공제돼요. 대신 배우자 상속공제를 받아요(상속세 및 증여세법 제21조 제2항).</p>
          <h3>신고를 안 하면 어떻게 되나요?</h3>
          <p>신고기한 안에 신고하지 않으면 일괄공제 5억원만 공제돼요(제21조 제1항 단서). 기초공제와 인적공제 합계가 5억원을 넘는 집은 그만큼 손해일 수 있어서 기한 안에 신고하는 게 좋아요.</p>
          <h2>근거 자료</h2>
          <ul>
            <li><a href="https://www.law.go.kr/법령/상속세및증여세법/제18조" target="_blank" rel="noopener noreferrer">상속세 및 증여세법 제18조(기초공제)</a> — 2억원</li>
            <li><a href="https://www.law.go.kr/법령/상속세및증여세법/제19조" target="_blank" rel="noopener noreferrer">상속세 및 증여세법 제19조(배우자 상속공제)</a> — 5억~30억원, 법정상속분 한도</li>
            <li><a href="https://www.law.go.kr/법령/상속세및증여세법/제20조" target="_blank" rel="noopener noreferrer">상속세 및 증여세법 제20조(그 밖의 인적공제)</a> — 자녀 1명당 5천만원</li>
            <li><a href="https://www.law.go.kr/법령/상속세및증여세법/제21조" target="_blank" rel="noopener noreferrer">상속세 및 증여세법 제21조(일괄공제)</a> — 5억원</li>
            <li><a href="https://www.law.go.kr/법령/상속세및증여세법/제22조" target="_blank" rel="noopener noreferrer">상속세 및 증여세법 제22조(금융재산 상속공제)</a> — 최대 2억원</li>
            <li><a href="https://www.law.go.kr/법령/상속세및증여세법/제26조" target="_blank" rel="noopener noreferrer">상속세 및 증여세법 제26조(상속세 세율)</a> — 10~50%</li>
            <li><a href="https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?cntntsId=7956&mi=6528" target="_blank" rel="noopener noreferrer">국세청 개인신고안내 - 상속세 항목별 설명</a></li>
          </ul>
        </article>
      </div>
      <JsonLd data={[breadcrumbLd, appLd, faqLd]} />
    </>
  );
}