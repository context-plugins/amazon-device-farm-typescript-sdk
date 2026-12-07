import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateVpceConfiguration = {
  DeviceFarm20150623UpdateVpceConfiguration: "DeviceFarm_20150623.UpdateVPCEConfiguration",
} as const;
export type XAmzTargetUpdateVpceConfiguration =
  | (typeof XAmzTargetUpdateVpceConfiguration)[keyof typeof XAmzTargetUpdateVpceConfiguration]
  | (string & {});

export const xAmzTargetUpdateVpceConfigurationSchema: EnumSchema<XAmzTargetUpdateVpceConfiguration> =
  s.enumOf<XAmzTargetUpdateVpceConfiguration>(XAmzTargetUpdateVpceConfiguration);
