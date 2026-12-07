import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the insights report for the run. */
export const StatusRunInsights = {
  Pending: "PENDING",
  Running: "RUNNING",
  Completed: "COMPLETED",
  Skipped: "SKIPPED",
  Errored: "ERRORED",
} as const;
export type StatusRunInsights = (typeof StatusRunInsights)[keyof typeof StatusRunInsights] | (string & {});

export const statusRunInsightsSchema: EnumSchema<StatusRunInsights> =
  s.enumOf<StatusRunInsights>(StatusRunInsights);
