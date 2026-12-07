import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { testGridSessionActionSchema, type TestGridSessionAction } from "./test-grid-session-action.js";

export type ListTestGridSessionActionsResult = {
  /** The action taken by the session. */
  actions?: TestGridSessionAction[];
  /** Pagination token. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTestGridSessionActionsResultSchema: Schema<ListTestGridSessionActionsResult> =
  s.object<ListTestGridSessionActionsResult>(
    {
      actions: s.optional(s.array(s.lazy(() => testGridSessionActionSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
