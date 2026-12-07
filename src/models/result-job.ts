import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The job's result. Allowed values include: PENDING PASSED WARNED FAILED SKIPPED ERRORED STOPPED
 */
export const ResultJob = {
  Pending: "PENDING",
  Passed: "PASSED",
  Warned: "WARNED",
  Failed: "FAILED",
  Skipped: "SKIPPED",
  Errored: "ERRORED",
  Stopped: "STOPPED",
} as const;
export type ResultJob = (typeof ResultJob)[keyof typeof ResultJob] | (string & {});

export const resultJobSchema: EnumSchema<ResultJob> = s.enumOf<ResultJob>(ResultJob);
