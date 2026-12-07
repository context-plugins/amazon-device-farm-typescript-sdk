import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetTestGridSession = {
  DeviceFarm20150623GetTestGridSession: "DeviceFarm_20150623.GetTestGridSession",
} as const;
export type XAmzTargetGetTestGridSession =
  | (typeof XAmzTargetGetTestGridSession)[keyof typeof XAmzTargetGetTestGridSession]
  | (string & {});

export const xAmzTargetGetTestGridSessionSchema: EnumSchema<XAmzTargetGetTestGridSession> =
  s.enumOf<XAmzTargetGetTestGridSession>(XAmzTargetGetTestGridSession);
