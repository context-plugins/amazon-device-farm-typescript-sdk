import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { monetaryAmountSchema, type MonetaryAmount } from "./monetary-amount.js";
import { offeringStatusSchema, type OfferingStatus } from "./offering-status.js";

export type OfferingTransaction = {
  offeringStatus?: OfferingStatus;
  /** The transaction ID of the offering transaction. */
  transactionId?: string;
  /** The ID that corresponds to a device offering promotion. */
  offeringPromotionId?: string;
  /** The date on which an offering transaction was created. */
  createdOn?: Date;
  cost?: MonetaryAmount;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const offeringTransactionSchema: Schema<OfferingTransaction> = s.object<OfferingTransaction>(
  {
    offeringStatus: s.optional(s.lazy(() => offeringStatusSchema)),
    transactionId: s.optional(s.string()),
    offeringPromotionId: s.optional(s.string()),
    createdOn: s.optional(s.dateTime()),
    cost: s.optional(s.lazy(() => monetaryAmountSchema)),
  },
  { additionalProperties: s.json() },
);
