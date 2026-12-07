import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusTestGridSessionSchema, type StatusTestGridSession } from "./status-test-grid-session.js";

export type TestGridSession = {
  /** The ARN of the session. */
  arn?: string;
  /** The state of the session. */
  status?: StatusTestGridSession;
  /** The time that the session was started. */
  created?: Date;
  /** The time the session ended. */
  ended?: Date;
  /** The number of billed minutes that were used for this session. */
  billingMinutes?: number;
  /** A JSON object of options and parameters passed to the Selenium WebDriver. */
  seleniumProperties?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const testGridSessionSchema: Schema<TestGridSession> = s.object<TestGridSession>(
  {
    arn: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusTestGridSessionSchema)),
    created: s.optional(s.dateTime()),
    ended: s.optional(s.dateTime()),
    billingMinutes: s.optional(s.float64()),
    seleniumProperties: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
