import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListRuns = {
  DeviceFarm20150623ListRuns: "DeviceFarm_20150623.ListRuns",
} as const;
export type XAmzTargetListRuns = (typeof XAmzTargetListRuns)[keyof typeof XAmzTargetListRuns] | (string & {});

export const xAmzTargetListRunsSchema: EnumSchema<XAmzTargetListRuns> =
  s.enumOf<XAmzTargetListRuns>(XAmzTargetListRuns);
