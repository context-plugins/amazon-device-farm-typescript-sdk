import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListTestGridSessionArtifacts = {
  DeviceFarm20150623ListTestGridSessionArtifacts: "DeviceFarm_20150623.ListTestGridSessionArtifacts",
} as const;
export type XAmzTargetListTestGridSessionArtifacts =
  | (typeof XAmzTargetListTestGridSessionArtifacts)[keyof typeof XAmzTargetListTestGridSessionArtifacts]
  | (string & {});

export const xAmzTargetListTestGridSessionArtifactsSchema: EnumSchema<XAmzTargetListTestGridSessionArtifacts> =
  s.enumOf<XAmzTargetListTestGridSessionArtifacts>(XAmzTargetListTestGridSessionArtifacts);
