import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateProject = {
  DeviceFarm20150623CreateProject: "DeviceFarm_20150623.CreateProject",
} as const;
export type XAmzTargetCreateProject =
  | (typeof XAmzTargetCreateProject)[keyof typeof XAmzTargetCreateProject]
  | (string & {});

export const xAmzTargetCreateProjectSchema: EnumSchema<XAmzTargetCreateProject> =
  s.enumOf<XAmzTargetCreateProject>(XAmzTargetCreateProject);
