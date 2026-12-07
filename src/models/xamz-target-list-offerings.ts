import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListOfferings = {
  DeviceFarm20150623ListOfferings: "DeviceFarm_20150623.ListOfferings",
} as const;
export type XAmzTargetListOfferings =
  | (typeof XAmzTargetListOfferings)[keyof typeof XAmzTargetListOfferings]
  | (string & {});

export const xAmzTargetListOfferingsSchema: EnumSchema<XAmzTargetListOfferings> =
  s.enumOf<XAmzTargetListOfferings>(XAmzTargetListOfferings);
