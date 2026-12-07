import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListSamples = {
  DeviceFarm20150623ListSamples: "DeviceFarm_20150623.ListSamples",
} as const;
export type XAmzTargetListSamples =
  | (typeof XAmzTargetListSamples)[keyof typeof XAmzTargetListSamples]
  | (string & {});

export const xAmzTargetListSamplesSchema: EnumSchema<XAmzTargetListSamples> =
  s.enumOf<XAmzTargetListSamples>(XAmzTargetListSamples);
