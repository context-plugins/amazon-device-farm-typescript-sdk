import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type specified for the offering status. */
export const TypeOfferingStatus = {
  Purchase: "PURCHASE",
  Renew: "RENEW",
  System: "SYSTEM",
} as const;
export type TypeOfferingStatus = (typeof TypeOfferingStatus)[keyof typeof TypeOfferingStatus] | (string & {});

export const typeOfferingStatusSchema: EnumSchema<TypeOfferingStatus> =
  s.enumOf<TypeOfferingStatus>(TypeOfferingStatus);
