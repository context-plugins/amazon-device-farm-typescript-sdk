import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListProjects = {
  DeviceFarm20150623ListProjects: "DeviceFarm_20150623.ListProjects",
} as const;
export type XAmzTargetListProjects =
  | (typeof XAmzTargetListProjects)[keyof typeof XAmzTargetListProjects]
  | (string & {});

export const xAmzTargetListProjectsSchema: EnumSchema<XAmzTargetListProjects> =
  s.enumOf<XAmzTargetListProjects>(XAmzTargetListProjects);
