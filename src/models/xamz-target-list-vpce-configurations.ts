import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListVpceConfigurations = {
  DeviceFarm20150623ListVpceConfigurations: "DeviceFarm_20150623.ListVPCEConfigurations",
} as const;
export type XAmzTargetListVpceConfigurations =
  | (typeof XAmzTargetListVpceConfigurations)[keyof typeof XAmzTargetListVpceConfigurations]
  | (string & {});

export const xAmzTargetListVpceConfigurationsSchema: EnumSchema<XAmzTargetListVpceConfigurations> =
  s.enumOf<XAmzTargetListVpceConfigurations>(XAmzTargetListVpceConfigurations);
