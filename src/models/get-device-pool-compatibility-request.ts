import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  scheduleRunConfigurationSchema,
  type ScheduleRunConfiguration,
} from "./schedule-run-configuration.js";
import { scheduleRunTestSchema, type ScheduleRunTest } from "./schedule-run-test.js";
import { testTypeSchema, type TestType } from "./test-type.js";

export type GetDevicePoolCompatibilityRequest = {
  /** The device pool's ARN. */
  devicePoolArn: string;
  /** The ARN of the app that is associated with the specified device pool. */
  appArn?: string;
  /**
   * The test type for the specified device pool. Allowed values include the following:
   * BUILTIN_FUZZ. APPIUM_JAVA_JUNIT. APPIUM_JAVA_TESTNG. APPIUM_PYTHON. APPIUM_NODE. APPIUM_RUBY.
   * APPIUM_WEB_JAVA_JUNIT. APPIUM_WEB_JAVA_TESTNG. APPIUM_WEB_PYTHON. APPIUM_WEB_NODE.
   * APPIUM_WEB_RUBY. INSTRUMENTATION. XCTEST. XCTEST_UI.
   */
  testType?: TestType;
  test?: ScheduleRunTest;
  configuration?: ScheduleRunConfiguration;
  /** The ARN of the project for which you want to check device pool compatibility. */
  projectArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDevicePoolCompatibilityRequestSchema: Schema<GetDevicePoolCompatibilityRequest> =
  s.object<GetDevicePoolCompatibilityRequest>(
    {
      devicePoolArn: s.string(),
      appArn: s.optional(s.string()),
      testType: s.optional(s.lazy(() => testTypeSchema)),
      test: s.optional(s.lazy(() => scheduleRunTestSchema)),
      configuration: s.optional(s.lazy(() => scheduleRunConfigurationSchema)),
      projectArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
