import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStopRun = {
  DeviceFarm20150623StopRun: "DeviceFarm_20150623.StopRun",
} as const;
export type XAmzTargetStopRun = (typeof XAmzTargetStopRun)[keyof typeof XAmzTargetStopRun] | (string & {});

export const xAmzTargetStopRunSchema: EnumSchema<XAmzTargetStopRun> =
  s.enumOf<XAmzTargetStopRun>(XAmzTargetStopRun);
