import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The problem's result. Allowed values include: PENDING PASSED WARNED FAILED SKIPPED ERRORED
 * STOPPED
 */
export const ResultProblem = {
  Pending: "PENDING",
  Passed: "PASSED",
  Warned: "WARNED",
  Failed: "FAILED",
  Skipped: "SKIPPED",
  Errored: "ERRORED",
  Stopped: "STOPPED",
} as const;
export type ResultProblem = (typeof ResultProblem)[keyof typeof ResultProblem] | (string & {});

export const resultProblemSchema: EnumSchema<ResultProblem> = s.enumOf<ResultProblem>(ResultProblem);
