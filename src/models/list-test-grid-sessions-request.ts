import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusListTestGridSessionsRequestSchema,
  type StatusListTestGridSessionsRequest,
} from "./status-list-test-grid-sessions-request.js";

export type ListTestGridSessionsRequest = {
  /** ARN of a TestGridProject. */
  projectArn: string;
  /** Return only sessions in this state. */
  status?: StatusListTestGridSessionsRequest;
  /** Return only sessions created after this time. */
  creationTimeAfter?: Date;
  /** Return only sessions created before this time. */
  creationTimeBefore?: Date;
  /** Return only sessions that ended after this time. */
  endTimeAfter?: Date;
  /** Return only sessions that ended before this time. */
  endTimeBefore?: Date;
  /** Return only this many results at a time. */
  maxResult?: number;
  /** Pagination token. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTestGridSessionsRequestSchema: Schema<ListTestGridSessionsRequest> =
  s.object<ListTestGridSessionsRequest>(
    {
      projectArn: s.string(),
      status: s.optional(s.lazy(() => statusListTestGridSessionsRequestSchema)),
      creationTimeAfter: s.optional(s.dateTime()),
      creationTimeBefore: s.optional(s.dateTime()),
      endTimeAfter: s.optional(s.dateTime()),
      endTimeBefore: s.optional(s.dateTime()),
      maxResult: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
