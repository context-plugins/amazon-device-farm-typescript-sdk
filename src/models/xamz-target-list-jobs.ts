import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListJobs = {
  DeviceFarm20150623ListJobs: "DeviceFarm_20150623.ListJobs",
} as const;
export type XAmzTargetListJobs = (typeof XAmzTargetListJobs)[keyof typeof XAmzTargetListJobs] | (string & {});

export const xAmzTargetListJobsSchema: EnumSchema<XAmzTargetListJobs> =
  s.enumOf<XAmzTargetListJobs>(XAmzTargetListJobs);
