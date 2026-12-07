import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { frequencySchema, type Frequency } from "./frequency.js";
import { monetaryAmountSchema, type MonetaryAmount } from "./monetary-amount.js";

export type RecurringCharge = {
  cost?: MonetaryAmount;
  /** The frequency in which charges recur. */
  frequency?: Frequency;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recurringChargeSchema: Schema<RecurringCharge> = s.object<RecurringCharge>(
  {
    cost: s.optional(s.lazy(() => monetaryAmountSchema)),
    frequency: s.optional(s.lazy(() => frequencySchema)),
  },
  { additionalProperties: s.json() },
);
