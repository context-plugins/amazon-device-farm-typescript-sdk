import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListOfferingTransactions = {
  DeviceFarm20150623ListOfferingTransactions: "DeviceFarm_20150623.ListOfferingTransactions",
} as const;
export type XAmzTargetListOfferingTransactions =
  | (typeof XAmzTargetListOfferingTransactions)[keyof typeof XAmzTargetListOfferingTransactions]
  | (string & {});

export const xAmzTargetListOfferingTransactionsSchema: EnumSchema<XAmzTargetListOfferingTransactions> =
  s.enumOf<XAmzTargetListOfferingTransactions>(XAmzTargetListOfferingTransactions);
