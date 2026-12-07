import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusJobInsightsSchema, type StatusJobInsights } from "./status-job-insights.js";
import { testReportSchema, type TestReport } from "./test-report.js";

export type JobInsights = {
  /** The status of the insights report for the job. */
  status?: StatusJobInsights;
  testReport?: TestReport;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobInsightsSchema: Schema<JobInsights> = s.object<JobInsights>(
  {
    status: s.optional(s.lazy(() => statusJobInsightsSchema)),
    testReport: s.optional(s.lazy(() => testReportSchema)),
  },
  { additionalProperties: s.json() },
);
