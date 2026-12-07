import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetScheduleRun = {
  DeviceFarm20150623ScheduleRun: "DeviceFarm_20150623.ScheduleRun",
} as const;
export type XAmzTargetScheduleRun =
  | (typeof XAmzTargetScheduleRun)[keyof typeof XAmzTargetScheduleRun]
  | (string & {});

export const xAmzTargetScheduleRunSchema: EnumSchema<XAmzTargetScheduleRun> =
  s.enumOf<XAmzTargetScheduleRun>(XAmzTargetScheduleRun);
