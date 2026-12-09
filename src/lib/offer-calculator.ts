export type OfferBasis = "equity" | "enterprise";

export type OfferInput = {
  basis: OfferBasis;
  offeredAmount: number;
  adjustedEbitda: number;
  cash: number;
  interestBearingDebt: number;
};

export function calculateOffer(input: OfferInput) {
  const amounts = [
    input.offeredAmount,
    input.adjustedEbitda,
    input.cash,
    input.interestBearingDebt,
  ];
  if (!amounts.every(Number.isFinite)) return { status: "incomplete" as const };
  if (
    (input.basis !== "equity" && input.basis !== "enterprise") ||
    input.offeredAmount < 0 ||
    input.cash < 0 ||
    input.interestBearingDebt < 0
  ) {
    return { status: "invalid" as const };
  }

  const netDebt = input.interestBearingDebt - input.cash;
  const enterpriseValue =
    input.basis === "equity" ? input.offeredAmount + netDebt : input.offeredAmount;
  const equityValue =
    input.basis === "equity" ? input.offeredAmount : enterpriseValue - netDebt;
  const evEbitda =
    input.adjustedEbitda > 0 && enterpriseValue >= 0
      ? enterpriseValue / input.adjustedEbitda
      : null;
  if (
    ![netDebt, enterpriseValue, equityValue].every(Number.isFinite) ||
    (evEbitda !== null && !Number.isFinite(evEbitda))
  ) {
    return { status: "overflow" as const };
  }

  return {
    status: "ok" as const,
    ...input,
    netDebt,
    enterpriseValue,
    equityValue,
    evEbitda,
  };
}
