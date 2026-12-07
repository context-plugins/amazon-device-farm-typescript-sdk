import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The run's result. Allowed values include: PENDING PASSED WARNED FAILED SKIPPED ERRORED STOPPED
 */
export const ResultRun = {
  Pending: "PENDING",
  Passed: "PASSED",
  Warned: "WARNED",
  Failed: "FAILED",
  Skipped: "SKIPPED",
  Errored: "ERRORED",
  Stopped: "STOPPED",
} as const;
export type ResultRun = (typeof ResultRun)[keyof typeof ResultRun] | (string & {});

export const resultRunSchema: EnumSchema<ResultRun> = s.enumOf<ResultRun>(ResultRun);
