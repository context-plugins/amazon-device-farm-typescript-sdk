import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateProject = {
  DeviceFarm20150623UpdateProject: "DeviceFarm_20150623.UpdateProject",
} as const;
export type XAmzTargetUpdateProject =
  | (typeof XAmzTargetUpdateProject)[keyof typeof XAmzTargetUpdateProject]
  | (string & {});

export const xAmzTargetUpdateProjectSchema: EnumSchema<XAmzTargetUpdateProject> =
  s.enumOf<XAmzTargetUpdateProject>(XAmzTargetUpdateProject);
