import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetDevicePoolCompatibility = {
  DeviceFarm20150623GetDevicePoolCompatibility: "DeviceFarm_20150623.GetDevicePoolCompatibility",
} as const;
export type XAmzTargetGetDevicePoolCompatibility =
  | (typeof XAmzTargetGetDevicePoolCompatibility)[keyof typeof XAmzTargetGetDevicePoolCompatibility]
  | (string & {});

export const xAmzTargetGetDevicePoolCompatibilitySchema: EnumSchema<XAmzTargetGetDevicePoolCompatibility> =
  s.enumOf<XAmzTargetGetDevicePoolCompatibility>(XAmzTargetGetDevicePoolCompatibility);
