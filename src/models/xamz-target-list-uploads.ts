import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListUploads = {
  DeviceFarm20150623ListUploads: "DeviceFarm_20150623.ListUploads",
} as const;
export type XAmzTargetListUploads =
  | (typeof XAmzTargetListUploads)[keyof typeof XAmzTargetListUploads]
  | (string & {});

export const xAmzTargetListUploadsSchema: EnumSchema<XAmzTargetListUploads> =
  s.enumOf<XAmzTargetListUploads>(XAmzTargetListUploads);
