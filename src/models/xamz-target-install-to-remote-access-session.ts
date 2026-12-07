import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetInstallToRemoteAccessSession = {
  DeviceFarm20150623InstallToRemoteAccessSession: "DeviceFarm_20150623.InstallToRemoteAccessSession",
} as const;
export type XAmzTargetInstallToRemoteAccessSession =
  | (typeof XAmzTargetInstallToRemoteAccessSession)[keyof typeof XAmzTargetInstallToRemoteAccessSession]
  | (string & {});

export const xAmzTargetInstallToRemoteAccessSessionSchema: EnumSchema<XAmzTargetInstallToRemoteAccessSession> =
  s.enumOf<XAmzTargetInstallToRemoteAccessSession>(XAmzTargetInstallToRemoteAccessSession);
