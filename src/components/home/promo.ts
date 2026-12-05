// The sale on the pricing page and the strip on the home page. Every number here is a PLACEHOLDER until the
// owner sets the real offer; change them in this file only. When `endsAt` passes, the offer hides itself:
// the timer never resets, so it never lies about urgency.
export const PROMO = {
  on: true,
  name: "Launch week",
  endsAt: "2026-12-12T23:59:59+05:00",
  /** Team Pro is this many percent off for the first `months` months on monthly billing. */
  proOff: 50,
  months: 3,
  /** Annual billing is this many percent off for good, and stacks on the sale while it runs. */
  annualOff: 20,
};

export const PRO_SEAT = 20;
export const FREE_SEATS = 3;

export function promoLive(now = Date.now()) {
  return PROMO.on && now < Date.parse(PROMO.endsAt);
}

/** Team Pro per person per month, for the billing picked and whether the sale is on. */
export function proPrice(annual: boolean, live: boolean) {
  const yearly = 1 - PROMO.annualOff / 100;
  if (annual) return Math.round(PRO_SEAT * yearly * (live ? 1 - PROMO.proOff / 100 : 1));
  return live ? Math.round(PRO_SEAT * (1 - PROMO.proOff / 100)) : PRO_SEAT;
}
