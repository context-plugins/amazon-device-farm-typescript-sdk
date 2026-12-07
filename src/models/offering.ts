import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { platformOfferingSchema, type PlatformOffering } from "./platform-offering.js";
import { recurringChargeSchema, type RecurringCharge } from "./recurring-charge.js";
import { typeOfferingSchema, type TypeOffering } from "./type-offering.js";

export type Offering = {
  /** The ID that corresponds to a device offering. */
  id?: string;
  /** A string that describes the offering. */
  description?: string;
  /** The type of offering (for example, RECURRING) for a device. */
  type?: TypeOffering;
  /** The platform of the device (for example, ANDROID or IOS). */
  platform?: PlatformOffering;
  /** Specifies whether there are recurring charges for the offering. */
  recurringCharges?: RecurringCharge[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const offeringSchema: Schema<Offering> = s.object<Offering>(
  {
    id: s.optional(s.string()),
    description: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeOfferingSchema)),
    platform: s.optional(s.lazy(() => platformOfferingSchema)),
    recurringCharges: s.optional(s.array(s.lazy(() => recurringChargeSchema))),
  },
  { additionalProperties: s.json() },
);
