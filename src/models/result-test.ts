import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The test's result. Allowed values include: PENDING PASSED WARNED FAILED SKIPPED ERRORED STOPPED
 */
export const ResultTest = {
  Pending: "PENDING",
  Passed: "PASSED",
  Warned: "WARNED",
  Failed: "FAILED",
  Skipped: "SKIPPED",
  Errored: "ERRORED",
  Stopped: "STOPPED",
} as const;
export type ResultTest = (typeof ResultTest)[keyof typeof ResultTest] | (string & {});

export const resultTestSchema: EnumSchema<ResultTest> = s.enumOf<ResultTest>(ResultTest);
