import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteVpceConfiguration = {
  DeviceFarm20150623DeleteVpceConfiguration: "DeviceFarm_20150623.DeleteVPCEConfiguration",
} as const;
export type XAmzTargetDeleteVpceConfiguration =
  | (typeof XAmzTargetDeleteVpceConfiguration)[keyof typeof XAmzTargetDeleteVpceConfiguration]
  | (string & {});

export const xAmzTargetDeleteVpceConfigurationSchema: EnumSchema<XAmzTargetDeleteVpceConfiguration> =
  s.enumOf<XAmzTargetDeleteVpceConfiguration>(XAmzTargetDeleteVpceConfiguration);
