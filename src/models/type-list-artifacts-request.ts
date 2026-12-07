import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The artifacts' type. Allowed values include: FILE LOG SCREENSHOT */
export const TypeListArtifactsRequest = {
  Screenshot: "SCREENSHOT",
  File: "FILE",
  Log: "LOG",
} as const;
export type TypeListArtifactsRequest =
  | (typeof TypeListArtifactsRequest)[keyof typeof TypeListArtifactsRequest]
  | (string & {});

export const typeListArtifactsRequestSchema: EnumSchema<TypeListArtifactsRequest> =
  s.enumOf<TypeListArtifactsRequest>(TypeListArtifactsRequest);
