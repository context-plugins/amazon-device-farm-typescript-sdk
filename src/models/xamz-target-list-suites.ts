import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListSuites = {
  DeviceFarm20150623ListSuites: "DeviceFarm_20150623.ListSuites",
} as const;
export type XAmzTargetListSuites =
  | (typeof XAmzTargetListSuites)[keyof typeof XAmzTargetListSuites]
  | (string & {});

export const xAmzTargetListSuitesSchema: EnumSchema<XAmzTargetListSuites> =
  s.enumOf<XAmzTargetListSuites>(XAmzTargetListSuites);
