import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteTestGridProject = {
  DeviceFarm20150623DeleteTestGridProject: "DeviceFarm_20150623.DeleteTestGridProject",
} as const;
export type XAmzTargetDeleteTestGridProject =
  | (typeof XAmzTargetDeleteTestGridProject)[keyof typeof XAmzTargetDeleteTestGridProject]
  | (string & {});

export const xAmzTargetDeleteTestGridProjectSchema: EnumSchema<XAmzTargetDeleteTestGridProject> =
  s.enumOf<XAmzTargetDeleteTestGridProject>(XAmzTargetDeleteTestGridProject);
