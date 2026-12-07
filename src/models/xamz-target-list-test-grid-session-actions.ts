import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListTestGridSessionActions = {
  DeviceFarm20150623ListTestGridSessionActions: "DeviceFarm_20150623.ListTestGridSessionActions",
} as const;
export type XAmzTargetListTestGridSessionActions =
  | (typeof XAmzTargetListTestGridSessionActions)[keyof typeof XAmzTargetListTestGridSessionActions]
  | (string & {});

export const xAmzTargetListTestGridSessionActionsSchema: EnumSchema<XAmzTargetListTestGridSessionActions> =
  s.enumOf<XAmzTargetListTestGridSessionActions>(XAmzTargetListTestGridSessionActions);
