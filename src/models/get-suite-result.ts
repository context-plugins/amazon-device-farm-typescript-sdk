import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { suiteSchema, type Suite } from "./suite.js";

export type GetSuiteResult = {
  suite?: Suite;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSuiteResultSchema: Schema<GetSuiteResult> = s.object<GetSuiteResult>(
  {
    suite: s.optional(s.lazy(() => suiteSchema)),
  },
  { additionalProperties: s.json() },
);
