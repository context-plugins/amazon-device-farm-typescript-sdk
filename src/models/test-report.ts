import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { testReportMetricsSchema, type TestReportMetrics } from "./test-report-metrics.js";

export type TestReport = {
  /** A message associated with the test report. */
  message?: string;
  metrics?: TestReportMetrics;
  /** A URL to the detailed test results. */
  testDetailsUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const testReportSchema: Schema<TestReport> = s.object<TestReport>(
  {
    message: s.optional(s.string()),
    metrics: s.optional(s.lazy(() => testReportMetricsSchema)),
    testDetailsUrl: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
