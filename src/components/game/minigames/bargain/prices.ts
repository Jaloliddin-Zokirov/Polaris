// The numbers of the bargain. Every road ends in a sale: a bolder one only ends at a higher price,
// so a careful player never "loses".

export type OpeningId = "modest" | "fair" | "bold";

export type Opening = {
  id: OpeningId;
  // What the player asks first.
  ask: number;
  // What the buyer answers.
  counter: number;
  // What the buyer pays when the player holds out.
  raised: number;
};

export const OPENINGS: readonly Opening[] = [
  { id: "modest", ask: 12, counter: 10, raised: 11 },
  { id: "fair", ask: 16, counter: 12, raised: 14 },
  { id: "bold", ask: 20, counter: 14, raised: 17 },
];

// The buyer's opening when the player lets them speak first.
export const BUYER_OFFER = 8;
