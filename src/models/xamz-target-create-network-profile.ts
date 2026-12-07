import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateNetworkProfile = {
  DeviceFarm20150623CreateNetworkProfile: "DeviceFarm_20150623.CreateNetworkProfile",
} as const;
export type XAmzTargetCreateNetworkProfile =
  | (typeof XAmzTargetCreateNetworkProfile)[keyof typeof XAmzTargetCreateNetworkProfile]
  | (string & {});

export const xAmzTargetCreateNetworkProfileSchema: EnumSchema<XAmzTargetCreateNetworkProfile> =
  s.enumOf<XAmzTargetCreateNetworkProfile>(XAmzTargetCreateNetworkProfile);
