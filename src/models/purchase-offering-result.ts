import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { offeringTransactionSchema, type OfferingTransaction } from "./offering-transaction.js";

export type PurchaseOfferingResult = {
  offeringTransaction?: OfferingTransaction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const purchaseOfferingResultSchema: Schema<PurchaseOfferingResult> = s.object<PurchaseOfferingResult>(
  {
    offeringTransaction: s.optional(s.lazy(() => offeringTransactionSchema)),
  },
  { additionalProperties: s.json() },
);
