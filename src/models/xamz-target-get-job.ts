import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetJob = {
  DeviceFarm20150623GetJob: "DeviceFarm_20150623.GetJob",
} as const;
export type XAmzTargetGetJob = (typeof XAmzTargetGetJob)[keyof typeof XAmzTargetGetJob] | (string & {});

export const xAmzTargetGetJobSchema: EnumSchema<XAmzTargetGetJob> =
  s.enumOf<XAmzTargetGetJob>(XAmzTargetGetJob);
