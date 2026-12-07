import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRenewOffering = {
  DeviceFarm20150623RenewOffering: "DeviceFarm_20150623.RenewOffering",
} as const;
export type XAmzTargetRenewOffering =
  | (typeof XAmzTargetRenewOffering)[keyof typeof XAmzTargetRenewOffering]
  | (string & {});

export const xAmzTargetRenewOfferingSchema: EnumSchema<XAmzTargetRenewOffering> =
  s.enumOf<XAmzTargetRenewOffering>(XAmzTargetRenewOffering);
