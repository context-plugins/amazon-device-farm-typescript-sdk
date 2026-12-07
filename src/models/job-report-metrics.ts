import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type JobReportMetrics = {
  /** The total number of jobs in the run. */
  jobsTotal?: number;
  /** The number of jobs that passed. */
  jobsPassed?: number;
  /** The number of jobs that failed. */
  jobsFailed?: number;
  /** The number of jobs that were skipped. */
  jobsSkipped?: number;
  /** The number of jobs that errored. */
  jobsErrored?: number;
  /** The number of jobs that were stopped. */
  jobsStopped?: number;
  /** The percentage of jobs that passed. */
  jobsPassedPercentage?: number;
  /** The total execution duration of all jobs in the run, in seconds. */
  totalJobExecutionDurationSeconds?: number;
  /** The average execution duration of jobs in the run, in seconds. */
  averageJobExecutionDurationSeconds?: number;
  /** The median execution duration of jobs in the run, in seconds. */
  medianJobExecutionDurationSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobReportMetricsSchema: Schema<JobReportMetrics> = s.object<JobReportMetrics>(
  {
    jobsTotal: s.optional(s.int()),
    jobsPassed: s.optional(s.int()),
    jobsFailed: s.optional(s.int()),
    jobsSkipped: s.optional(s.int()),
    jobsErrored: s.optional(s.int()),
    jobsStopped: s.optional(s.int()),
    jobsPassedPercentage: s.optional(s.float64()),
    totalJobExecutionDurationSeconds: s.optional(s.float64()),
    averageJobExecutionDurationSeconds: s.optional(s.float64()),
    medianJobExecutionDurationSeconds: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
