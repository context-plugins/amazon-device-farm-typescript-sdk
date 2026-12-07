import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListOfferingPromotions = {
  DeviceFarm20150623ListOfferingPromotions: "DeviceFarm_20150623.ListOfferingPromotions",
} as const;
export type XAmzTargetListOfferingPromotions =
  | (typeof XAmzTargetListOfferingPromotions)[keyof typeof XAmzTargetListOfferingPromotions]
  | (string & {});

export const xAmzTargetListOfferingPromotionsSchema: EnumSchema<XAmzTargetListOfferingPromotions> =
  s.enumOf<XAmzTargetListOfferingPromotions>(XAmzTargetListOfferingPromotions);
