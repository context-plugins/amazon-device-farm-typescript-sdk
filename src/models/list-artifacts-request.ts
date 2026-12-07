import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeListArtifactsRequestSchema,
  type TypeListArtifactsRequest,
} from "./type-list-artifacts-request.js";

export type ListArtifactsRequest = {
  /** The run, job, suite, or test ARN. */
  arn: string;
  /** The artifacts' type. Allowed values include: FILE LOG SCREENSHOT */
  type: TypeListArtifactsRequest;
  /**
   * An identifier that was returned from the previous call to this operation, which can be used to
   * return the next set of items in the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listArtifactsRequestSchema: Schema<ListArtifactsRequest> = s.object<ListArtifactsRequest>(
  {
    arn: s.string(),
    type: typeListArtifactsRequestSchema,
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
