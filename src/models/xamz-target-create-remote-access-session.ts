import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateRemoteAccessSession = {
  DeviceFarm20150623CreateRemoteAccessSession: "DeviceFarm_20150623.CreateRemoteAccessSession",
} as const;
export type XAmzTargetCreateRemoteAccessSession =
  | (typeof XAmzTargetCreateRemoteAccessSession)[keyof typeof XAmzTargetCreateRemoteAccessSession]
  | (string & {});

export const xAmzTargetCreateRemoteAccessSessionSchema: EnumSchema<XAmzTargetCreateRemoteAccessSession> =
  s.enumOf<XAmzTargetCreateRemoteAccessSession>(XAmzTargetCreateRemoteAccessSession);
