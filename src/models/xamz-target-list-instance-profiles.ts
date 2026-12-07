import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListInstanceProfiles = {
  DeviceFarm20150623ListInstanceProfiles: "DeviceFarm_20150623.ListInstanceProfiles",
} as const;
export type XAmzTargetListInstanceProfiles =
  | (typeof XAmzTargetListInstanceProfiles)[keyof typeof XAmzTargetListInstanceProfiles]
  | (string & {});

export const xAmzTargetListInstanceProfilesSchema: EnumSchema<XAmzTargetListInstanceProfiles> =
  s.enumOf<XAmzTargetListInstanceProfiles>(XAmzTargetListInstanceProfiles);
