import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { testGridSessionSchema, type TestGridSession } from "./test-grid-session.js";

export type ListTestGridSessionsResult = {
  /** The sessions that match the criteria in a ListTestGridSessionsRequest. */
  testGridSessions?: TestGridSession[];
  /** Pagination token. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTestGridSessionsResultSchema: Schema<ListTestGridSessionsResult> =
  s.object<ListTestGridSessionsResult>(
    {
      testGridSessions: s.optional(s.array(s.lazy(() => testGridSessionSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
