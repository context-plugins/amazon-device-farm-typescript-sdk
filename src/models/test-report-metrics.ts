import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TestReportMetrics = {
  /** The total number of tests in the job. */
  testsTotal?: number;
  /** The number of tests that passed. */
  testsPassed?: number;
  /** The number of tests that failed. */
  testsFailed?: number;
  /** The number of tests that were skipped. */
  testsSkipped?: number;
  /** The number of tests that errored. */
  testsErrored?: number;
  /** The number of tests with other result types. */
  testsOther?: number;
  /** The percentage of tests that passed. */
  testsPassedPercentage?: number;
  /** The total execution duration of all tests in the job, in seconds. */
  totalTestExecutionDurationSeconds?: number;
  /** The median execution duration of tests in the job, in seconds. */
  medianTestExecutionDurationSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const testReportMetricsSchema: Schema<TestReportMetrics> = s.object<TestReportMetrics>(
  {
    testsTotal: s.optional(s.int()),
    testsPassed: s.optional(s.int()),
    testsFailed: s.optional(s.int()),
    testsSkipped: s.optional(s.int()),
    testsErrored: s.optional(s.int()),
    testsOther: s.optional(s.int()),
    testsPassedPercentage: s.optional(s.float64()),
    totalTestExecutionDurationSeconds: s.optional(s.float64()),
    medianTestExecutionDurationSeconds: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
