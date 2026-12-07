import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { offeringPromotionSchema, type OfferingPromotion } from "./offering-promotion.js";

export type ListOfferingPromotionsResult = {
  /** Information about the offering promotions. */
  offeringPromotions?: OfferingPromotion[];
  /**
   * An identifier to be used in the next call to this operation, to return the next set of items in
   * the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listOfferingPromotionsResultSchema: Schema<ListOfferingPromotionsResult> =
  s.object<ListOfferingPromotionsResult>(
    {
      offeringPromotions: s.optional(s.array(s.lazy(() => offeringPromotionSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
