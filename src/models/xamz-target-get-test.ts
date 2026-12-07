import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetTest = {
  DeviceFarm20150623GetTest: "DeviceFarm_20150623.GetTest",
} as const;
export type XAmzTargetGetTest = (typeof XAmzTargetGetTest)[keyof typeof XAmzTargetGetTest] | (string & {});

export const xAmzTargetGetTestSchema: EnumSchema<XAmzTargetGetTest> =
  s.enumOf<XAmzTargetGetTest>(XAmzTargetGetTest);
