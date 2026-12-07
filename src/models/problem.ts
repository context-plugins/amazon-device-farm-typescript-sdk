import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deviceSchema, type Device } from "./device.js";
import { problemDetailSchema, type ProblemDetail } from "./problem-detail.js";
import { resultProblemSchema, type ResultProblem } from "./result-problem.js";

export type Problem = {
  run?: ProblemDetail;
  job?: ProblemDetail;
  suite?: ProblemDetail;
  test?: ProblemDetail;
  device?: Device;
  /**
   * The problem's result. Allowed values include: PENDING PASSED WARNED FAILED SKIPPED ERRORED
   * STOPPED
   */
  result?: ResultProblem;
  /** A message about the problem's result. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const problemSchema: Schema<Problem> = s.object<Problem>(
  {
    run: s.optional(s.lazy(() => problemDetailSchema)),
    job: s.optional(s.lazy(() => problemDetailSchema)),
    suite: s.optional(s.lazy(() => problemDetailSchema)),
    test: s.optional(s.lazy(() => problemDetailSchema)),
    device: s.optional(s.lazy(() => deviceSchema)),
    result: s.optional(s.lazy(() => resultProblemSchema)),
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
