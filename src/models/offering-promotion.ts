import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OfferingPromotion = {
  /** The ID of the offering promotion. */
  id?: string;
  /** A string that describes the offering promotion. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const offeringPromotionSchema: Schema<OfferingPromotion> = s.object<OfferingPromotion>(
  {
    id: s.optional(s.string()),
    description: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
