import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListTestGridProjectsRequest = {
  /** Return no more than this number of results. */
  maxResult?: number;
  /** From a response, used to continue a paginated listing. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTestGridProjectsRequestSchema: Schema<ListTestGridProjectsRequest> =
  s.object<ListTestGridProjectsRequest>(
    {
      maxResult: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
