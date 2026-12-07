import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetVpceConfiguration = {
  DeviceFarm20150623GetVpceConfiguration: "DeviceFarm_20150623.GetVPCEConfiguration",
} as const;
export type XAmzTargetGetVpceConfiguration =
  | (typeof XAmzTargetGetVpceConfiguration)[keyof typeof XAmzTargetGetVpceConfiguration]
  | (string & {});

export const xAmzTargetGetVpceConfigurationSchema: EnumSchema<XAmzTargetGetVpceConfiguration> =
  s.enumOf<XAmzTargetGetVpceConfiguration>(XAmzTargetGetVpceConfiguration);
