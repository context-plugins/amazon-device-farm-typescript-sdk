import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetInstanceProfile = {
  DeviceFarm20150623GetInstanceProfile: "DeviceFarm_20150623.GetInstanceProfile",
} as const;
export type XAmzTargetGetInstanceProfile =
  | (typeof XAmzTargetGetInstanceProfile)[keyof typeof XAmzTargetGetInstanceProfile]
  | (string & {});

export const xAmzTargetGetInstanceProfileSchema: EnumSchema<XAmzTargetGetInstanceProfile> =
  s.enumOf<XAmzTargetGetInstanceProfile>(XAmzTargetGetInstanceProfile);
