import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListTestGridSessionActionsRequest = {
  /** The ARN of the session to retrieve. */
  sessionArn: string;
  /** The maximum number of sessions to return per response. */
  maxResult?: number;
  /** Pagination token. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTestGridSessionActionsRequestSchema: Schema<ListTestGridSessionActionsRequest> =
  s.object<ListTestGridSessionActionsRequest>(
    {
      sessionArn: s.string(),
      maxResult: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
