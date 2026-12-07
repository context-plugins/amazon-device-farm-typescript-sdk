import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListTests = {
  DeviceFarm20150623ListTests: "DeviceFarm_20150623.ListTests",
} as const;
export type XAmzTargetListTests =
  | (typeof XAmzTargetListTests)[keyof typeof XAmzTargetListTests]
  | (string & {});

export const xAmzTargetListTestsSchema: EnumSchema<XAmzTargetListTests> =
  s.enumOf<XAmzTargetListTests>(XAmzTargetListTests);
