import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { testGridSessionArtifactSchema, type TestGridSessionArtifact } from "./test-grid-session-artifact.js";

export type ListTestGridSessionArtifactsResult = {
  /** A list of test grid session artifacts for a TestGridSession. */
  artifacts?: TestGridSessionArtifact[];
  /** Pagination token. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTestGridSessionArtifactsResultSchema: Schema<ListTestGridSessionArtifactsResult> =
  s.object<ListTestGridSessionArtifactsResult>(
    {
      artifacts: s.optional(s.array(s.lazy(() => testGridSessionArtifactSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
