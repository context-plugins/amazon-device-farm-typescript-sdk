import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the insights report for the job. */
export const StatusJobInsights = {
  Pending: "PENDING",
  Running: "RUNNING",
  Completed: "COMPLETED",
  Skipped: "SKIPPED",
  Errored: "ERRORED",
} as const;
export type StatusJobInsights = (typeof StatusJobInsights)[keyof typeof StatusJobInsights] | (string & {});

export const statusJobInsightsSchema: EnumSchema<StatusJobInsights> =
  s.enumOf<StatusJobInsights>(StatusJobInsights);
