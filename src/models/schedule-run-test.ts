import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeBuiltinfuzzSchema, type TypeBuiltinfuzz } from "./type-builtinfuzz.js";

export type ScheduleRunTest = {
  /**
   * The test's type. Must be one of the following values: BUILTIN_FUZZ APPIUM_JAVA_JUNIT
   * APPIUM_JAVA_TESTNG APPIUM_PYTHON APPIUM_NODE APPIUM_RUBY APPIUM_WEB_JAVA_JUNIT
   * APPIUM_WEB_JAVA_TESTNG APPIUM_WEB_PYTHON APPIUM_WEB_NODE APPIUM_WEB_RUBY INSTRUMENTATION XCTEST
   * XCTEST_UI
   */
  type: TypeBuiltinfuzz;
  /** The ARN of the uploaded test to be run. */
  testPackageArn?: string;
  /** The ARN of the YAML-formatted test specification. */
  testSpecArn?: string;
  /** The test's filter. */
  filter?: string;
  /**
   * The test's parameters, such as test framework parameters and fixture settings. Parameters are
   * represented by name-value pairs of strings. For fuzz tests (Android only): event_count: The
   * number of events, between 1 and 10000, that the UI fuzz test should perform. throttle: The
   * time, in ms, between 0 and 1000, that the UI fuzz test should wait between events. seed: A seed
   * to use for randomizing the UI fuzz test. Using the same seed value between tests ensures
   * identical event sequences. For Instrumentation: filter: A test filter string. Examples: Running
   * a single test case: com.android.abc.Test1
   */
  parameters?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduleRunTestSchema: Schema<ScheduleRunTest> = s.object<ScheduleRunTest>(
  {
    type: typeBuiltinfuzzSchema,
    testPackageArn: s.optional(s.string()),
    testSpecArn: s.optional(s.string()),
    filter: s.optional(s.string()),
    parameters: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
