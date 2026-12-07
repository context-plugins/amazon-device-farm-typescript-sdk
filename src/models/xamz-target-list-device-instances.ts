import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListDeviceInstances = {
  DeviceFarm20150623ListDeviceInstances: "DeviceFarm_20150623.ListDeviceInstances",
} as const;
export type XAmzTargetListDeviceInstances =
  | (typeof XAmzTargetListDeviceInstances)[keyof typeof XAmzTargetListDeviceInstances]
  | (string & {});

export const xAmzTargetListDeviceInstancesSchema: EnumSchema<XAmzTargetListDeviceInstances> =
  s.enumOf<XAmzTargetListDeviceInstances>(XAmzTargetListDeviceInstances);
