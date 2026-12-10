export type Freelance = { gross: number; incomeTax: number; localTax: number; total: number; net: number };

/** 사업소득 원천징수: 소득세 3%(원 단위 절사) + 지방소득세 소득세의 10%(10원 미만 절사) */
export function withhold(gross: number): Freelance {
  const incomeTax = Math.floor(gross * 0.03);
  const localTax = Math.floor((incomeTax * 0.1) / 10) * 10;
  const total = incomeTax + localTax;
  return { gross, incomeTax, localTax, total, net: gross - total };
}

/** 받고 싶은 실수령액에서 세전 금액을 역산 (실수령 = 세전 - 3.3%) */
export function grossFromNet(net: number): Freelance {
  let g = Math.round(net / 0.967);
  for (let i = 0; i < 5000 && withhold(g).net > net; i++) g -= 1;
  for (let i = 0; i < 5000 && withhold(g).net < net; i++) g += 1;
  return withhold(g);
}
