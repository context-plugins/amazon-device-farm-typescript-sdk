import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateDevicePool = {
  DeviceFarm20150623UpdateDevicePool: "DeviceFarm_20150623.UpdateDevicePool",
} as const;
export type XAmzTargetUpdateDevicePool =
  | (typeof XAmzTargetUpdateDevicePool)[keyof typeof XAmzTargetUpdateDevicePool]
  | (string & {});

export const xAmzTargetUpdateDevicePoolSchema: EnumSchema<XAmzTargetUpdateDevicePool> =
  s.enumOf<XAmzTargetUpdateDevicePool>(XAmzTargetUpdateDevicePool);
