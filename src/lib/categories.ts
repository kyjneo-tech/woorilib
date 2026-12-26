export type CategorySlug = "money" | "insurance" | "living";

export type Category = {
  slug: CategorySlug;
  label: string;
  title: string;
  description: string;
  metaTitle?: string;
  guide?: { heading: string; items: { href: string; label: string; text: string }[] };
};

export const CATEGORIES: Record<CategorySlug, Category> = {
  money: {
    slug: "money",
    label: "돈·세금",
    title: "돈·세금",
    description:
      "연말정산, 공제·감면, 카드·계좌 관리처럼 해마다 반복되는 돈 문제를 제도 원문 기준으로 정리합니다.",
  },
  insurance: {
    slug: "insurance",
    metaTitle: "실손보험 청구·본인부담상한제·건강검진 정리 | 보험·의료비 가이드",
    guide: {
      heading: "상황별로 먼저 볼 글",
      items: [
        { href: "/posts/silson-claim-guide-2026", label: "병원비를 실손보험으로 청구하고 싶다면", text: "실손24 앱으로 서류 없이 청구하는 순서와 청구기한을 봅니다." },
        { href: "/posts/samsung-fire-silson-claim-docs-2026", label: "통원·입원·약제비 서류가 헷갈린다면", text: "삼성화재 기준으로 상황별 필요 서류를 나눠 정리했습니다." },
        { href: "/posts/out-of-pocket-cap-refund-2026", label: "병원비가 한 해에 많이 나왔다면", text: "본인부담상한제로 돌려받을 수 있는지 소득분위별로 확인합니다." },
        { href: "/posts/hidden-insurance-claim-find-2026", label: "내가 받을 보험금이 있는지 모르겠다면", text: "숨은 보험금을 조회하는 순서와 시효 주의점을 봅니다." },
        { href: "/posts/national-health-checkup-guide-2026", label: "올해 건강검진을 놓치기 싫다면", text: "대상 나이와 주기, 조회 방법을 공단 안내 기준으로 정리했습니다." },
        { href: "/tools/medical-expense", label: "의료비를 연말정산에 반영하려면", text: "의료비 세액공제 계산기로 공제 가능 금액을 계산해 봅니다." },
        { href: "/tools/insurance-premium-credit", label: "낸 보험료의 세액공제가 궁금하다면", text: "보장성 보험료 세액공제 한도를 계산합니다." },
        { href: "/tools/health-insurance", label: "건강보험료를 계산해 보고 싶다면", text: "건강보험료 계산기로 대략의 금액을 확인합니다." },
      ],
    },
    label: "보험·의료비",
    title: "보험·의료비",
    description:
      "실손보험 청구, 자기부담금, 병원비 서류처럼 헷갈리는 보험·의료비 절차를 한 번에 정리합니다.",
  },
  living: {
    slug: "living",
    label: "생활·테크",
    title: "생활·테크",
    description:
      "집안 인터넷, 무선 공유기, 생활 속 기기 설정처럼 직접 손으로 고칠 수 있는 문제를 다룹니다.",
  },
};

export const CATEGORY_LIST: Category[] = [
  CATEGORIES.money,
  CATEGORIES.insurance,
  CATEGORIES.living,
];

export function isCategorySlug(value: string): value is CategorySlug {
  return value in CATEGORIES;
}

export function categoryOf(slug: string): Category {
  if (!isCategorySlug(slug)) {
    throw new Error(
      `알 수 없는 카테고리입니다: "${slug}" (가능한 값: ${Object.keys(CATEGORIES).join(", ")})`,
    );
  }
  return CATEGORIES[slug];
}

