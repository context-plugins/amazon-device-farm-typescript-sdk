import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { problemSchema, type Problem } from "./problem.js";

export type UniqueProblem = {
  /** A message about the unique problems' result. */
  message?: string;
  /** Information about the problems. */
  problems?: Problem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const uniqueProblemSchema: Schema<UniqueProblem> = s.object<UniqueProblem>(
  {
    message: s.optional(s.string()),
    problems: s.optional(s.array(s.lazy(() => problemSchema))),
  },
  { additionalProperties: s.json() },
);
