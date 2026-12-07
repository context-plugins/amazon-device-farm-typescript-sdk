import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the billing method for a test run: metered or unmetered. If the parameter is not
 * specified, the default value is metered. If you have unmetered device slots, you must set this to
 * unmetered to use them. Otherwise, the run is counted toward metered device minutes.
 */
export const BillingMethodRun = {
  Metered: "METERED",
  Unmetered: "UNMETERED",
} as const;
export type BillingMethodRun = (typeof BillingMethodRun)[keyof typeof BillingMethodRun] | (string & {});

export const billingMethodRunSchema: EnumSchema<BillingMethodRun> =
  s.enumOf<BillingMethodRun>(BillingMethodRun);
