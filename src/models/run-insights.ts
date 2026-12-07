import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobReportSchema, type JobReport } from "./job-report.js";
import { statusRunInsightsSchema, type StatusRunInsights } from "./status-run-insights.js";

export type RunInsights = {
  /** The status of the insights report for the run. */
  status?: StatusRunInsights;
  jobReport?: JobReport;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runInsightsSchema: Schema<RunInsights> = s.object<RunInsights>(
  {
    status: s.optional(s.lazy(() => statusRunInsightsSchema)),
    jobReport: s.optional(s.lazy(() => jobReportSchema)),
  },
  { additionalProperties: s.json() },
);
