import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The suite's result. Allowed values include: PENDING PASSED WARNED FAILED SKIPPED ERRORED STOPPED
 */
export const ResultSuite = {
  Pending: "PENDING",
  Passed: "PASSED",
  Warned: "WARNED",
  Failed: "FAILED",
  Skipped: "SKIPPED",
  Errored: "ERRORED",
  Stopped: "STOPPED",
} as const;
export type ResultSuite = (typeof ResultSuite)[keyof typeof ResultSuite] | (string & {});

export const resultSuiteSchema: EnumSchema<ResultSuite> = s.enumOf<ResultSuite>(ResultSuite);
