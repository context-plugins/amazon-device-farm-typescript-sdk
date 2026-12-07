import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PurchaseOfferingRequest = {
  /** The ID of the offering. */
  offeringId: string;
  /** The number of device slots to purchase in an offering request. */
  quantity: number;
  /** The ID of the offering promotion to be applied to the purchase. */
  offeringPromotionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const purchaseOfferingRequestSchema: Schema<PurchaseOfferingRequest> =
  s.object<PurchaseOfferingRequest>(
    {
      offeringId: s.string(),
      quantity: s.int(),
      offeringPromotionId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
