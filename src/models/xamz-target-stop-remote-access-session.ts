import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStopRemoteAccessSession = {
  DeviceFarm20150623StopRemoteAccessSession: "DeviceFarm_20150623.StopRemoteAccessSession",
} as const;
export type XAmzTargetStopRemoteAccessSession =
  | (typeof XAmzTargetStopRemoteAccessSession)[keyof typeof XAmzTargetStopRemoteAccessSession]
  | (string & {});

export const xAmzTargetStopRemoteAccessSessionSchema: EnumSchema<XAmzTargetStopRemoteAccessSession> =
  s.enumOf<XAmzTargetStopRemoteAccessSession>(XAmzTargetStopRemoteAccessSession);
