import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { testSchema, type Test } from "./test.js";

export type GetTestResult = {
  test?: Test;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTestResultSchema: Schema<GetTestResult> = s.object<GetTestResult>(
  {
    test: s.optional(s.lazy(() => testSchema)),
  },
  { additionalProperties: s.json() },
);
