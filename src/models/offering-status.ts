import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { offeringSchema, type Offering } from "./offering.js";
import { typeOfferingStatusSchema, type TypeOfferingStatus } from "./type-offering-status.js";

export type OfferingStatus = {
  /** The type specified for the offering status. */
  type?: TypeOfferingStatus;
  offering?: Offering;
  /** The number of available devices in the offering. */
  quantity?: number;
  /** The date on which the offering is effective. */
  effectiveOn?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const offeringStatusSchema: Schema<OfferingStatus> = s.object<OfferingStatus>(
  {
    type: s.optional(s.lazy(() => typeOfferingStatusSchema)),
    offering: s.optional(s.lazy(() => offeringSchema)),
    quantity: s.optional(s.int()),
    effectiveOn: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
