import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetRun = {
  DeviceFarm20150623GetRun: "DeviceFarm_20150623.GetRun",
} as const;
export type XAmzTargetGetRun = (typeof XAmzTargetGetRun)[keyof typeof XAmzTargetGetRun] | (string & {});

export const xAmzTargetGetRunSchema: EnumSchema<XAmzTargetGetRun> =
  s.enumOf<XAmzTargetGetRun>(XAmzTargetGetRun);
