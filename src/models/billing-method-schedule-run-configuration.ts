import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the billing method for a test run: metered or unmetered. If the parameter is not
 * specified, the default value is metered. If you have purchased unmetered device slots, you must
 * set this parameter to unmetered to make use of them. Otherwise, your run counts against your
 * metered time.
 */
export const BillingMethodScheduleRunConfiguration = {
  Metered: "METERED",
  Unmetered: "UNMETERED",
} as const;
export type BillingMethodScheduleRunConfiguration =
  | (typeof BillingMethodScheduleRunConfiguration)[keyof typeof BillingMethodScheduleRunConfiguration]
  | (string & {});

export const billingMethodScheduleRunConfigurationSchema: EnumSchema<BillingMethodScheduleRunConfiguration> =
  s.enumOf<BillingMethodScheduleRunConfiguration>(BillingMethodScheduleRunConfiguration);
