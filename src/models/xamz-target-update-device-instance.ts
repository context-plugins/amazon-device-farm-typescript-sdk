import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateDeviceInstance = {
  DeviceFarm20150623UpdateDeviceInstance: "DeviceFarm_20150623.UpdateDeviceInstance",
} as const;
export type XAmzTargetUpdateDeviceInstance =
  | (typeof XAmzTargetUpdateDeviceInstance)[keyof typeof XAmzTargetUpdateDeviceInstance]
  | (string & {});

export const xAmzTargetUpdateDeviceInstanceSchema: EnumSchema<XAmzTargetUpdateDeviceInstance> =
  s.enumOf<XAmzTargetUpdateDeviceInstance>(XAmzTargetUpdateDeviceInstance);
