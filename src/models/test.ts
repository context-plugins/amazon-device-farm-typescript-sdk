import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { countersSchema, type Counters } from "./counters.js";
import { deviceMinutesSchema, type DeviceMinutes } from "./device-minutes.js";
import { resultTestSchema, type ResultTest } from "./result-test.js";
import { statusTestSchema, type StatusTest } from "./status-test.js";
import { typeBuiltinfuzzSchema, type TypeBuiltinfuzz } from "./type-builtinfuzz.js";

export type Test = {
  /** The test's ARN. */
  arn?: string;
  /** The test's name. */
  name?: string;
  /**
   * The test's type. Must be one of the following values: BUILTIN_FUZZ APPIUM_JAVA_JUNIT
   * APPIUM_JAVA_TESTNG APPIUM_PYTHON APPIUM_NODE APPIUM_RUBY APPIUM_WEB_JAVA_JUNIT
   * APPIUM_WEB_JAVA_TESTNG APPIUM_WEB_PYTHON APPIUM_WEB_NODE APPIUM_WEB_RUBY INSTRUMENTATION XCTEST
   * XCTEST_UI
   */
  type?: TypeBuiltinfuzz;
  /** When the test was created. */
  created?: Date;
  /**
   * The test's status. Allowed values include: PENDING PENDING_CONCURRENCY PENDING_DEVICE
   * PROCESSING SCHEDULING PREPARING RUNNING COMPLETED STOPPING
   */
  status?: StatusTest;
  /**
   * The test's result. Allowed values include: PENDING PASSED WARNED FAILED SKIPPED ERRORED STOPPED
   */
  result?: ResultTest;
  /** The test's start time. */
  started?: Date;
  /** The test's stop time. */
  stopped?: Date;
  counters?: Counters;
  /** A message about the test's result. */
  message?: string;
  deviceMinutes?: DeviceMinutes;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const testSchema: Schema<Test> = s.object<Test>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeBuiltinfuzzSchema)),
    created: s.optional(s.dateTime()),
    status: s.optional(s.lazy(() => statusTestSchema)),
    result: s.optional(s.lazy(() => resultTestSchema)),
    started: s.optional(s.dateTime()),
    stopped: s.optional(s.dateTime()),
    counters: s.optional(s.lazy(() => countersSchema)),
    message: s.optional(s.string()),
    deviceMinutes: s.optional(s.lazy(() => deviceMinutesSchema)),
  },
  { additionalProperties: s.json() },
);
