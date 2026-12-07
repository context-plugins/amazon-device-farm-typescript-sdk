import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateVpceConfiguration = {
  DeviceFarm20150623CreateVpceConfiguration: "DeviceFarm_20150623.CreateVPCEConfiguration",
} as const;
export type XAmzTargetCreateVpceConfiguration =
  | (typeof XAmzTargetCreateVpceConfiguration)[keyof typeof XAmzTargetCreateVpceConfiguration]
  | (string & {});

export const xAmzTargetCreateVpceConfigurationSchema: EnumSchema<XAmzTargetCreateVpceConfiguration> =
  s.enumOf<XAmzTargetCreateVpceConfiguration>(XAmzTargetCreateVpceConfiguration);
