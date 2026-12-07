import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteNetworkProfile = {
  DeviceFarm20150623DeleteNetworkProfile: "DeviceFarm_20150623.DeleteNetworkProfile",
} as const;
export type XAmzTargetDeleteNetworkProfile =
  | (typeof XAmzTargetDeleteNetworkProfile)[keyof typeof XAmzTargetDeleteNetworkProfile]
  | (string & {});

export const xAmzTargetDeleteNetworkProfileSchema: EnumSchema<XAmzTargetDeleteNetworkProfile> =
  s.enumOf<XAmzTargetDeleteNetworkProfile>(XAmzTargetDeleteNetworkProfile);
