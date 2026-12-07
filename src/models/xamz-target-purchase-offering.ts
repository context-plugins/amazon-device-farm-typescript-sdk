import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPurchaseOffering = {
  DeviceFarm20150623PurchaseOffering: "DeviceFarm_20150623.PurchaseOffering",
} as const;
export type XAmzTargetPurchaseOffering =
  | (typeof XAmzTargetPurchaseOffering)[keyof typeof XAmzTargetPurchaseOffering]
  | (string & {});

export const xAmzTargetPurchaseOfferingSchema: EnumSchema<XAmzTargetPurchaseOffering> =
  s.enumOf<XAmzTargetPurchaseOffering>(XAmzTargetPurchaseOffering);
