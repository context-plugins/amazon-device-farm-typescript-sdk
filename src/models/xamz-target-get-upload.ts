import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetUpload = {
  DeviceFarm20150623GetUpload: "DeviceFarm_20150623.GetUpload",
} as const;
export type XAmzTargetGetUpload =
  | (typeof XAmzTargetGetUpload)[keyof typeof XAmzTargetGetUpload]
  | (string & {});

export const xAmzTargetGetUploadSchema: EnumSchema<XAmzTargetGetUpload> =
  s.enumOf<XAmzTargetGetUpload>(XAmzTargetGetUpload);
