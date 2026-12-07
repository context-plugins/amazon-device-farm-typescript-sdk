import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeTestGridSessionArtifactSchema,
  type TypeTestGridSessionArtifact,
} from "./type-test-grid-session-artifact.js";

export type TestGridSessionArtifact = {
  /** The file name of the artifact. */
  filename?: string;
  /** The kind of artifact. */
  type?: TypeTestGridSessionArtifact;
  /** A semi-stable URL to the content of the object. */
  url?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const testGridSessionArtifactSchema: Schema<TestGridSessionArtifact> =
  s.object<TestGridSessionArtifact>(
    {
      filename: s.optional(s.string()),
      type: s.optional(s.lazy(() => typeTestGridSessionArtifactSchema)),
      url: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
