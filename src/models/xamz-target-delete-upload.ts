import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteUpload = {
  DeviceFarm20150623DeleteUpload: "DeviceFarm_20150623.DeleteUpload",
} as const;
export type XAmzTargetDeleteUpload =
  | (typeof XAmzTargetDeleteUpload)[keyof typeof XAmzTargetDeleteUpload]
  | (string & {});

export const xAmzTargetDeleteUploadSchema: EnumSchema<XAmzTargetDeleteUpload> =
  s.enumOf<XAmzTargetDeleteUpload>(XAmzTargetDeleteUpload);
