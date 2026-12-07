import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetDevicePool = {
  DeviceFarm20150623GetDevicePool: "DeviceFarm_20150623.GetDevicePool",
} as const;
export type XAmzTargetGetDevicePool =
  | (typeof XAmzTargetGetDevicePool)[keyof typeof XAmzTargetGetDevicePool]
  | (string & {});

export const xAmzTargetGetDevicePoolSchema: EnumSchema<XAmzTargetGetDevicePool> =
  s.enumOf<XAmzTargetGetDevicePool>(XAmzTargetGetDevicePool);
