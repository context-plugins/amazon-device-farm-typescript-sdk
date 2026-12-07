import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { testGridSessionSchema, type TestGridSession } from "./test-grid-session.js";

export type GetTestGridSessionResult = {
  testGridSession?: TestGridSession;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTestGridSessionResultSchema: Schema<GetTestGridSessionResult> =
  s.object<GetTestGridSessionResult>(
    {
      testGridSession: s.optional(s.lazy(() => testGridSessionSchema)),
    },
    { additionalProperties: s.json() },
  );
