import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TestGridSessionAction = {
  /** The action taken by the session. */
  action?: string;
  /** The time that the session invoked the action. */
  started?: Date;
  /** The time, in milliseconds, that the action took to complete in the browser. */
  duration?: number;
  /** HTTP status code returned to the browser when the action was taken. */
  statusCode?: string;
  /** HTTP method that the browser used to make the request. */
  requestMethod?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const testGridSessionActionSchema: Schema<TestGridSessionAction> = s.object<TestGridSessionAction>(
  {
    action: s.optional(s.string()),
    started: s.optional(s.dateTime()),
    duration: s.optional(s.int()),
    statusCode: s.optional(s.string()),
    requestMethod: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
