import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListArtifacts = {
  DeviceFarm20150623ListArtifacts: "DeviceFarm_20150623.ListArtifacts",
} as const;
export type XAmzTargetListArtifacts =
  | (typeof XAmzTargetListArtifacts)[keyof typeof XAmzTargetListArtifacts]
  | (string & {});

export const xAmzTargetListArtifactsSchema: EnumSchema<XAmzTargetListArtifacts> =
  s.enumOf<XAmzTargetListArtifacts>(XAmzTargetListArtifacts);
