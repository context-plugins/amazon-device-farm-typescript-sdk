import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetOfferingStatus = {
  DeviceFarm20150623GetOfferingStatus: "DeviceFarm_20150623.GetOfferingStatus",
} as const;
export type XAmzTargetGetOfferingStatus =
  | (typeof XAmzTargetGetOfferingStatus)[keyof typeof XAmzTargetGetOfferingStatus]
  | (string & {});

export const xAmzTargetGetOfferingStatusSchema: EnumSchema<XAmzTargetGetOfferingStatus> =
  s.enumOf<XAmzTargetGetOfferingStatus>(XAmzTargetGetOfferingStatus);
