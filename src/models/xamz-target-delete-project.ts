import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteProject = {
  DeviceFarm20150623DeleteProject: "DeviceFarm_20150623.DeleteProject",
} as const;
export type XAmzTargetDeleteProject =
  | (typeof XAmzTargetDeleteProject)[keyof typeof XAmzTargetDeleteProject]
  | (string & {});

export const xAmzTargetDeleteProjectSchema: EnumSchema<XAmzTargetDeleteProject> =
  s.enumOf<XAmzTargetDeleteProject>(XAmzTargetDeleteProject);
