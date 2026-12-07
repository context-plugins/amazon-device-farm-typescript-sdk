import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetNetworkProfile = {
  DeviceFarm20150623GetNetworkProfile: "DeviceFarm_20150623.GetNetworkProfile",
} as const;
export type XAmzTargetGetNetworkProfile =
  | (typeof XAmzTargetGetNetworkProfile)[keyof typeof XAmzTargetGetNetworkProfile]
  | (string & {});

export const xAmzTargetGetNetworkProfileSchema: EnumSchema<XAmzTargetGetNetworkProfile> =
  s.enumOf<XAmzTargetGetNetworkProfile>(XAmzTargetGetNetworkProfile);
