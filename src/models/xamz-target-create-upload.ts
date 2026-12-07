import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateUpload = {
  DeviceFarm20150623CreateUpload: "DeviceFarm_20150623.CreateUpload",
} as const;
export type XAmzTargetCreateUpload =
  | (typeof XAmzTargetCreateUpload)[keyof typeof XAmzTargetCreateUpload]
  | (string & {});

export const xAmzTargetCreateUploadSchema: EnumSchema<XAmzTargetCreateUpload> =
  s.enumOf<XAmzTargetCreateUpload>(XAmzTargetCreateUpload);
