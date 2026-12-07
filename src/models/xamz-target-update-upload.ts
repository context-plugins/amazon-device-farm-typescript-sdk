import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateUpload = {
  DeviceFarm20150623UpdateUpload: "DeviceFarm_20150623.UpdateUpload",
} as const;
export type XAmzTargetUpdateUpload =
  | (typeof XAmzTargetUpdateUpload)[keyof typeof XAmzTargetUpdateUpload]
  | (string & {});

export const xAmzTargetUpdateUploadSchema: EnumSchema<XAmzTargetUpdateUpload> =
  s.enumOf<XAmzTargetUpdateUpload>(XAmzTargetUpdateUpload);
