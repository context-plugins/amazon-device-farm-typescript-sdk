import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { runSchema, type Run } from "./run.js";

export type GetRunResult = {
  run?: Run;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRunResultSchema: Schema<GetRunResult> = s.object<GetRunResult>(
  {
    run: s.optional(s.lazy(() => runSchema)),
  },
  { additionalProperties: s.json() },
);
