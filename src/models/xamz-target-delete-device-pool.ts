import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteDevicePool = {
  DeviceFarm20150623DeleteDevicePool: "DeviceFarm_20150623.DeleteDevicePool",
} as const;
export type XAmzTargetDeleteDevicePool =
  | (typeof XAmzTargetDeleteDevicePool)[keyof typeof XAmzTargetDeleteDevicePool]
  | (string & {});

export const xAmzTargetDeleteDevicePoolSchema: EnumSchema<XAmzTargetDeleteDevicePool> =
  s.enumOf<XAmzTargetDeleteDevicePool>(XAmzTargetDeleteDevicePool);
