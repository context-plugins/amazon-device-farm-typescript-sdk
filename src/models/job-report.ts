import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobReportMetricsSchema, type JobReportMetrics } from "./job-report-metrics.js";

export type JobReport = {
  /** A message associated with the job report. */
  message?: string;
  metrics?: JobReportMetrics;
  /** A URL to the detailed job results. */
  jobDetailsUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobReportSchema: Schema<JobReport> = s.object<JobReport>(
  {
    message: s.optional(s.string()),
    metrics: s.optional(s.lazy(() => jobReportMetricsSchema)),
    jobDetailsUrl: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
