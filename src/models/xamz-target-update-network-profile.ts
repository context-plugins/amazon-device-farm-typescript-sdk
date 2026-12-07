import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateNetworkProfile = {
  DeviceFarm20150623UpdateNetworkProfile: "DeviceFarm_20150623.UpdateNetworkProfile",
} as const;
export type XAmzTargetUpdateNetworkProfile =
  | (typeof XAmzTargetUpdateNetworkProfile)[keyof typeof XAmzTargetUpdateNetworkProfile]
  | (string & {});

export const xAmzTargetUpdateNetworkProfileSchema: EnumSchema<XAmzTargetUpdateNetworkProfile> =
  s.enumOf<XAmzTargetUpdateNetworkProfile>(XAmzTargetUpdateNetworkProfile);
