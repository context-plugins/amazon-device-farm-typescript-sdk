import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetProject = {
  DeviceFarm20150623GetProject: "DeviceFarm_20150623.GetProject",
} as const;
export type XAmzTargetGetProject =
  | (typeof XAmzTargetGetProject)[keyof typeof XAmzTargetGetProject]
  | (string & {});

export const xAmzTargetGetProjectSchema: EnumSchema<XAmzTargetGetProject> =
  s.enumOf<XAmzTargetGetProject>(XAmzTargetGetProject);
