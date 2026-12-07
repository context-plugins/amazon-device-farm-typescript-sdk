import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListTestGridSessions = {
  DeviceFarm20150623ListTestGridSessions: "DeviceFarm_20150623.ListTestGridSessions",
} as const;
export type XAmzTargetListTestGridSessions =
  | (typeof XAmzTargetListTestGridSessions)[keyof typeof XAmzTargetListTestGridSessions]
  | (string & {});

export const xAmzTargetListTestGridSessionsSchema: EnumSchema<XAmzTargetListTestGridSessions> =
  s.enumOf<XAmzTargetListTestGridSessions>(XAmzTargetListTestGridSessions);
