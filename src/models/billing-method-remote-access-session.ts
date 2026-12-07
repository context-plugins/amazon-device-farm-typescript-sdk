import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The billing method of the remote access session. Possible values include METERED or UNMETERED.
 * For more information about metered devices, see AWS Device Farm terminology.
 */
export const BillingMethodRemoteAccessSession = {
  Metered: "METERED",
  Unmetered: "UNMETERED",
} as const;
export type BillingMethodRemoteAccessSession =
  | (typeof BillingMethodRemoteAccessSession)[keyof typeof BillingMethodRemoteAccessSession]
  | (string & {});

export const billingMethodRemoteAccessSessionSchema: EnumSchema<BillingMethodRemoteAccessSession> =
  s.enumOf<BillingMethodRemoteAccessSession>(BillingMethodRemoteAccessSession);
