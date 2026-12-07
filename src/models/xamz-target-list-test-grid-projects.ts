import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListTestGridProjects = {
  DeviceFarm20150623ListTestGridProjects: "DeviceFarm_20150623.ListTestGridProjects",
} as const;
export type XAmzTargetListTestGridProjects =
  | (typeof XAmzTargetListTestGridProjects)[keyof typeof XAmzTargetListTestGridProjects]
  | (string & {});

export const xAmzTargetListTestGridProjectsSchema: EnumSchema<XAmzTargetListTestGridProjects> =
  s.enumOf<XAmzTargetListTestGridProjects>(XAmzTargetListTestGridProjects);
