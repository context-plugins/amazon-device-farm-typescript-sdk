import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The result of the remote access session. Can be any of the following: PENDING. PASSED. WARNED.
 * FAILED. SKIPPED. ERRORED. STOPPED.
 */
export const Result = {
  Pending: "PENDING",
  Passed: "PASSED",
  Warned: "WARNED",
  Failed: "FAILED",
  Skipped: "SKIPPED",
  Errored: "ERRORED",
  Stopped: "STOPPED",
} as const;
export type Result = (typeof Result)[keyof typeof Result] | (string & {});

export const resultSchema: EnumSchema<Result> = s.enumOf<Result>(Result);
