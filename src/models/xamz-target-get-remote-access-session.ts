import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetRemoteAccessSession = {
  DeviceFarm20150623GetRemoteAccessSession: "DeviceFarm_20150623.GetRemoteAccessSession",
} as const;
export type XAmzTargetGetRemoteAccessSession =
  | (typeof XAmzTargetGetRemoteAccessSession)[keyof typeof XAmzTargetGetRemoteAccessSession]
  | (string & {});

export const xAmzTargetGetRemoteAccessSessionSchema: EnumSchema<XAmzTargetGetRemoteAccessSession> =
  s.enumOf<XAmzTargetGetRemoteAccessSession>(XAmzTargetGetRemoteAccessSession);
