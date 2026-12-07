import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteRemoteAccessSession = {
  DeviceFarm20150623DeleteRemoteAccessSession: "DeviceFarm_20150623.DeleteRemoteAccessSession",
} as const;
export type XAmzTargetDeleteRemoteAccessSession =
  | (typeof XAmzTargetDeleteRemoteAccessSession)[keyof typeof XAmzTargetDeleteRemoteAccessSession]
  | (string & {});

export const xAmzTargetDeleteRemoteAccessSessionSchema: EnumSchema<XAmzTargetDeleteRemoteAccessSession> =
  s.enumOf<XAmzTargetDeleteRemoteAccessSession>(XAmzTargetDeleteRemoteAccessSession);
