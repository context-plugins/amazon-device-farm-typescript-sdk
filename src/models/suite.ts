import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { countersSchema, type Counters } from "./counters.js";
import { deviceMinutesSchema, type DeviceMinutes } from "./device-minutes.js";
import { resultSuiteSchema, type ResultSuite } from "./result-suite.js";
import { statusSuiteSchema, type StatusSuite } from "./status-suite.js";
import { typeSuiteSchema, type TypeSuite } from "./type-suite.js";

export type Suite = {
  /** The suite's ARN. */
  arn?: string;
  /** The suite's name. */
  name?: string;
  /**
   * The suite's type. Must be one of the following values: BUILTIN_FUZZ APPIUM_JAVA_JUNIT
   * APPIUM_JAVA_TESTNG APPIUM_PYTHON APPIUM_NODE APPIUM_RUBY APPIUM_WEB_JAVA_JUNIT
   * APPIUM_WEB_JAVA_TESTNG APPIUM_WEB_PYTHON APPIUM_WEB_NODE APPIUM_WEB_RUBY INSTRUMENTATION XCTEST
   * XCTEST_UI
   */
  type?: TypeSuite;
  /** When the suite was created. */
  created?: Date;
  /**
   * The suite's status. Allowed values include: PENDING PENDING_CONCURRENCY PENDING_DEVICE
   * PROCESSING SCHEDULING PREPARING RUNNING COMPLETED STOPPING
   */
  status?: StatusSuite;
  /**
   * The suite's result. Allowed values include: PENDING PASSED WARNED FAILED SKIPPED ERRORED
   * STOPPED
   */
  result?: ResultSuite;
  /** The suite's start time. */
  started?: Date;
  /** The suite's stop time. */
  stopped?: Date;
  counters?: Counters;
  /** A message about the suite's result. */
  message?: string;
  deviceMinutes?: DeviceMinutes;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const suiteSchema: Schema<Suite> = s.object<Suite>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeSuiteSchema)),
    created: s.optional(s.dateTime()),
    status: s.optional(s.lazy(() => statusSuiteSchema)),
    result: s.optional(s.lazy(() => resultSuiteSchema)),
    started: s.optional(s.dateTime()),
    stopped: s.optional(s.dateTime()),
    counters: s.optional(s.lazy(() => countersSchema)),
    message: s.optional(s.string()),
    deviceMinutes: s.optional(s.lazy(() => deviceMinutesSchema)),
  },
  { additionalProperties: s.json() },
);
