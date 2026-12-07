import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The kind of artifact. */
export const TypeTestGridSessionArtifact = {
  Unknown: "UNKNOWN",
  Video: "VIDEO",
  SeleniumLog: "SELENIUM_LOG",
} as const;
export type TypeTestGridSessionArtifact =
  | (typeof TypeTestGridSessionArtifact)[keyof typeof TypeTestGridSessionArtifact]
  | (string & {});

export const typeTestGridSessionArtifactSchema: EnumSchema<TypeTestGridSessionArtifact> =
  s.enumOf<TypeTestGridSessionArtifact>(TypeTestGridSessionArtifact);
