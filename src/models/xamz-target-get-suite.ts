import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetSuite = {
  DeviceFarm20150623GetSuite: "DeviceFarm_20150623.GetSuite",
} as const;
export type XAmzTargetGetSuite = (typeof XAmzTargetGetSuite)[keyof typeof XAmzTargetGetSuite] | (string & {});

export const xAmzTargetGetSuiteSchema: EnumSchema<XAmzTargetGetSuite> =
  s.enumOf<XAmzTargetGetSuite>(XAmzTargetGetSuite);
