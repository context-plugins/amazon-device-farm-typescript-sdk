import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListDevicePools = {
  DeviceFarm20150623ListDevicePools: "DeviceFarm_20150623.ListDevicePools",
} as const;
export type XAmzTargetListDevicePools =
  | (typeof XAmzTargetListDevicePools)[keyof typeof XAmzTargetListDevicePools]
  | (string & {});

export const xAmzTargetListDevicePoolsSchema: EnumSchema<XAmzTargetListDevicePools> =
  s.enumOf<XAmzTargetListDevicePools>(XAmzTargetListDevicePools);
