import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListRemoteAccessSessions = {
  DeviceFarm20150623ListRemoteAccessSessions: "DeviceFarm_20150623.ListRemoteAccessSessions",
} as const;
export type XAmzTargetListRemoteAccessSessions =
  | (typeof XAmzTargetListRemoteAccessSessions)[keyof typeof XAmzTargetListRemoteAccessSessions]
  | (string & {});

export const xAmzTargetListRemoteAccessSessionsSchema: EnumSchema<XAmzTargetListRemoteAccessSessions> =
  s.enumOf<XAmzTargetListRemoteAccessSessions>(XAmzTargetListRemoteAccessSessions);
