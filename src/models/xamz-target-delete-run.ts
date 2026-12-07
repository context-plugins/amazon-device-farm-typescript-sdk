import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteRun = {
  DeviceFarm20150623DeleteRun: "DeviceFarm_20150623.DeleteRun",
} as const;
export type XAmzTargetDeleteRun =
  | (typeof XAmzTargetDeleteRun)[keyof typeof XAmzTargetDeleteRun]
  | (string & {});

export const xAmzTargetDeleteRunSchema: EnumSchema<XAmzTargetDeleteRun> =
  s.enumOf<XAmzTargetDeleteRun>(XAmzTargetDeleteRun);
