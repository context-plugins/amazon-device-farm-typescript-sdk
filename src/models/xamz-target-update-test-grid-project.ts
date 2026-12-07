import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateTestGridProject = {
  DeviceFarm20150623UpdateTestGridProject: "DeviceFarm_20150623.UpdateTestGridProject",
} as const;
export type XAmzTargetUpdateTestGridProject =
  | (typeof XAmzTargetUpdateTestGridProject)[keyof typeof XAmzTargetUpdateTestGridProject]
  | (string & {});

export const xAmzTargetUpdateTestGridProjectSchema: EnumSchema<XAmzTargetUpdateTestGridProject> =
  s.enumOf<XAmzTargetUpdateTestGridProject>(XAmzTargetUpdateTestGridProject);
