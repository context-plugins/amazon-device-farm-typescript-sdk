import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateInstanceProfile = {
  DeviceFarm20150623CreateInstanceProfile: "DeviceFarm_20150623.CreateInstanceProfile",
} as const;
export type XAmzTargetCreateInstanceProfile =
  | (typeof XAmzTargetCreateInstanceProfile)[keyof typeof XAmzTargetCreateInstanceProfile]
  | (string & {});

export const xAmzTargetCreateInstanceProfileSchema: EnumSchema<XAmzTargetCreateInstanceProfile> =
  s.enumOf<XAmzTargetCreateInstanceProfile>(XAmzTargetCreateInstanceProfile);
