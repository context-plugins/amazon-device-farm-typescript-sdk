import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeListTestGridSessionArtifactsRequestSchema,
  type TypeListTestGridSessionArtifactsRequest,
} from "./type-list-test-grid-session-artifacts-request.js";

export type ListTestGridSessionArtifactsRequest = {
  /** The ARN of a TestGridSession. */
  sessionArn: string;
  /** Limit results to a specified type of artifact. */
  type?: TypeListTestGridSessionArtifactsRequest;
  /** The maximum number of results to be returned by a request. */
  maxResult?: number;
  /** Pagination token. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTestGridSessionArtifactsRequestSchema: Schema<ListTestGridSessionArtifactsRequest> =
  s.object<ListTestGridSessionArtifactsRequest>(
    {
      sessionArn: s.string(),
      type: s.optional(s.lazy(() => typeListTestGridSessionArtifactsRequestSchema)),
      maxResult: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
