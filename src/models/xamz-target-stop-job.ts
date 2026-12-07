import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStopJob = {
  DeviceFarm20150623StopJob: "DeviceFarm_20150623.StopJob",
} as const;
export type XAmzTargetStopJob = (typeof XAmzTargetStopJob)[keyof typeof XAmzTargetStopJob] | (string & {});

export const xAmzTargetStopJobSchema: EnumSchema<XAmzTargetStopJob> =
  s.enumOf<XAmzTargetStopJob>(XAmzTargetStopJob);
