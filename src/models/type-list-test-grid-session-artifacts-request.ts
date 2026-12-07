import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Limit results to a specified type of artifact. */
export const TypeListTestGridSessionArtifactsRequest = {
  Video: "VIDEO",
  Log: "LOG",
} as const;
export type TypeListTestGridSessionArtifactsRequest =
  | (typeof TypeListTestGridSessionArtifactsRequest)[keyof typeof TypeListTestGridSessionArtifactsRequest]
  | (string & {});

export const typeListTestGridSessionArtifactsRequestSchema: EnumSchema<TypeListTestGridSessionArtifactsRequest> =
  s.enumOf<TypeListTestGridSessionArtifactsRequest>(TypeListTestGridSessionArtifactsRequest);
