import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListDevices = {
  DeviceFarm20150623ListDevices: "DeviceFarm_20150623.ListDevices",
} as const;
export type XAmzTargetListDevices =
  | (typeof XAmzTargetListDevices)[keyof typeof XAmzTargetListDevices]
  | (string & {});

export const xAmzTargetListDevicesSchema: EnumSchema<XAmzTargetListDevices> =
  s.enumOf<XAmzTargetListDevices>(XAmzTargetListDevices);
