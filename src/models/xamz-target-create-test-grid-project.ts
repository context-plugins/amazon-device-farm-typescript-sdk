import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateTestGridProject = {
  DeviceFarm20150623CreateTestGridProject: "DeviceFarm_20150623.CreateTestGridProject",
} as const;
export type XAmzTargetCreateTestGridProject =
  | (typeof XAmzTargetCreateTestGridProject)[keyof typeof XAmzTargetCreateTestGridProject]
  | (string & {});

export const xAmzTargetCreateTestGridProjectSchema: EnumSchema<XAmzTargetCreateTestGridProject> =
  s.enumOf<XAmzTargetCreateTestGridProject>(XAmzTargetCreateTestGridProject);
