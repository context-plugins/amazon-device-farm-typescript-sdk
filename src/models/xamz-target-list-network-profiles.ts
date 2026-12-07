import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListNetworkProfiles = {
  DeviceFarm20150623ListNetworkProfiles: "DeviceFarm_20150623.ListNetworkProfiles",
} as const;
export type XAmzTargetListNetworkProfiles =
  | (typeof XAmzTargetListNetworkProfiles)[keyof typeof XAmzTargetListNetworkProfiles]
  | (string & {});

export const xAmzTargetListNetworkProfilesSchema: EnumSchema<XAmzTargetListNetworkProfiles> =
  s.enumOf<XAmzTargetListNetworkProfiles>(XAmzTargetListNetworkProfiles);
