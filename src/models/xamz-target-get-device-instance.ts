import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetDeviceInstance = {
  DeviceFarm20150623GetDeviceInstance: "DeviceFarm_20150623.GetDeviceInstance",
} as const;
export type XAmzTargetGetDeviceInstance =
  | (typeof XAmzTargetGetDeviceInstance)[keyof typeof XAmzTargetGetDeviceInstance]
  | (string & {});

export const xAmzTargetGetDeviceInstanceSchema: EnumSchema<XAmzTargetGetDeviceInstance> =
  s.enumOf<XAmzTargetGetDeviceInstance>(XAmzTargetGetDeviceInstance);
