import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListUniqueProblems = {
  DeviceFarm20150623ListUniqueProblems: "DeviceFarm_20150623.ListUniqueProblems",
} as const;
export type XAmzTargetListUniqueProblems =
  | (typeof XAmzTargetListUniqueProblems)[keyof typeof XAmzTargetListUniqueProblems]
  | (string & {});

export const xAmzTargetListUniqueProblemsSchema: EnumSchema<XAmzTargetListUniqueProblems> =
  s.enumOf<XAmzTargetListUniqueProblems>(XAmzTargetListUniqueProblems);
