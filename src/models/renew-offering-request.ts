import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RenewOfferingRequest = {
  /** The ID of a request to renew an offering. */
  offeringId: string;
  /** The quantity requested in an offering renewal. */
  quantity: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const renewOfferingRequestSchema: Schema<RenewOfferingRequest> = s.object<RenewOfferingRequest>(
  {
    offeringId: s.string(),
    quantity: s.int(),
  },
  { additionalProperties: s.json() },
);
