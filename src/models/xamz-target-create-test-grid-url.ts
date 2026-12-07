import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateTestGridUrl = {
  DeviceFarm20150623CreateTestGridUrl: "DeviceFarm_20150623.CreateTestGridUrl",
} as const;
export type XAmzTargetCreateTestGridUrl =
  | (typeof XAmzTargetCreateTestGridUrl)[keyof typeof XAmzTargetCreateTestGridUrl]
  | (string & {});

export const xAmzTargetCreateTestGridUrlSchema: EnumSchema<XAmzTargetCreateTestGridUrl> =
  s.enumOf<XAmzTargetCreateTestGridUrl>(XAmzTargetCreateTestGridUrl);
