import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { countersSchema, type Counters } from "./counters.js";
import { deviceMinutesSchema, type DeviceMinutes } from "./device-minutes.js";
import { deviceSchema, type Device } from "./device.js";
import { jobInsightsSchema, type JobInsights } from "./job-insights.js";
import { resultJobSchema, type ResultJob } from "./result-job.js";
import { statusJobSchema, type StatusJob } from "./status-job.js";
import { typeJobSchema, type TypeJob } from "./type-job.js";

export type Job = {
  /** The job's ARN. */
  arn?: string;
  /** The job's name. */
  name?: string;
  /**
   * The job's type. Allowed values include the following: BUILTIN_FUZZ APPIUM_JAVA_JUNIT
   * APPIUM_JAVA_TESTNG APPIUM_PYTHON APPIUM_NODE APPIUM_RUBY APPIUM_WEB_JAVA_JUNIT
   * APPIUM_WEB_JAVA_TESTNG APPIUM_WEB_PYTHON APPIUM_WEB_NODE APPIUM_WEB_RUBY INSTRUMENTATION XCTEST
   * XCTEST_UI
   */
  type?: TypeJob;
  /** When the job was created. */
  created?: Date;
  /**
   * The job's status. Allowed values include: PENDING PENDING_CONCURRENCY PENDING_DEVICE PROCESSING
   * SCHEDULING PREPARING RUNNING COMPLETED STOPPING
   */
  status?: StatusJob;
  /**
   * The job's result. Allowed values include: PENDING PASSED WARNED FAILED SKIPPED ERRORED STOPPED
   */
  result?: ResultJob;
  /** The job's start time. */
  started?: Date;
  /** The job's stop time. */
  stopped?: Date;
  counters?: Counters;
  /** A message about the job's result. */
  message?: string;
  device?: Device;
  /** The ARN of the instance. */
  instanceArn?: string;
  deviceMinutes?: DeviceMinutes;
  /** The endpoint for streaming device video. */
  videoEndpoint?: string;
  /** This value is set to true if video capture is enabled. Otherwise, it is set to false. */
  videoCapture?: boolean;
  insights?: JobInsights;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobSchema: Schema<Job> = s.object<Job>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeJobSchema)),
    created: s.optional(s.dateTime()),
    status: s.optional(s.lazy(() => statusJobSchema)),
    result: s.optional(s.lazy(() => resultJobSchema)),
    started: s.optional(s.dateTime()),
    stopped: s.optional(s.dateTime()),
    counters: s.optional(s.lazy(() => countersSchema)),
    message: s.optional(s.string()),
    device: s.optional(s.lazy(() => deviceSchema)),
    instanceArn: s.optional(s.string()),
    deviceMinutes: s.optional(s.lazy(() => deviceMinutesSchema)),
    videoEndpoint: s.optional(s.string()),
    videoCapture: s.optional(s.boolean()),
    insights: s.optional(s.lazy(() => jobInsightsSchema)),
  },
  { additionalProperties: s.json() },
);
