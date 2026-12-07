import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetTestGridProject = {
  DeviceFarm20150623GetTestGridProject: "DeviceFarm_20150623.GetTestGridProject",
} as const;
export type XAmzTargetGetTestGridProject =
  | (typeof XAmzTargetGetTestGridProject)[keyof typeof XAmzTargetGetTestGridProject]
  | (string & {});

export const xAmzTargetGetTestGridProjectSchema: EnumSchema<XAmzTargetGetTestGridProject> =
  s.enumOf<XAmzTargetGetTestGridProject>(XAmzTargetGetTestGridProject);
