import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateInstanceProfile = {
  DeviceFarm20150623UpdateInstanceProfile: "DeviceFarm_20150623.UpdateInstanceProfile",
} as const;
export type XAmzTargetUpdateInstanceProfile =
  | (typeof XAmzTargetUpdateInstanceProfile)[keyof typeof XAmzTargetUpdateInstanceProfile]
  | (string & {});

export const xAmzTargetUpdateInstanceProfileSchema: EnumSchema<XAmzTargetUpdateInstanceProfile> =
  s.enumOf<XAmzTargetUpdateInstanceProfile>(XAmzTargetUpdateInstanceProfile);
