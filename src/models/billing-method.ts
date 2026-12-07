import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The billing method for the remote access session. */
export const BillingMethod = {
  Metered: "METERED",
  Unmetered: "UNMETERED",
} as const;
export type BillingMethod = (typeof BillingMethod)[keyof typeof BillingMethod] | (string & {});

export const billingMethodSchema: EnumSchema<BillingMethod> = s.enumOf<BillingMethod>(BillingMethod);
