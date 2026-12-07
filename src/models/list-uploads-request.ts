import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeListUploadsRequestSchema, type TypeListUploadsRequest } from "./type-list-uploads-request.js";

export type ListUploadsRequest = {
  /** The Amazon Resource Name (ARN) of the project for which you want to list uploads. */
  arn: string;
  /**
   * The type of upload. Must be one of the following values: ANDROID_APP IOS_APP WEB_APP
   * EXTERNAL_DATA APPIUM_JAVA_JUNIT_TEST_PACKAGE APPIUM_JAVA_TESTNG_TEST_PACKAGE
   * APPIUM_PYTHON_TEST_PACKAGE APPIUM_NODE_TEST_PACKAGE APPIUM_RUBY_TEST_PACKAGE
   * APPIUM_WEB_JAVA_JUNIT_TEST_PACKAGE APPIUM_WEB_JAVA_TESTNG_TEST_PACKAGE
   * APPIUM_WEB_PYTHON_TEST_PACKAGE APPIUM_WEB_NODE_TEST_PACKAGE APPIUM_WEB_RUBY_TEST_PACKAGE
   * INSTRUMENTATION_TEST_PACKAGE XCTEST_TEST_PACKAGE XCTEST_UI_TEST_PACKAGE
   * APPIUM_JAVA_JUNIT_TEST_SPEC APPIUM_JAVA_TESTNG_TEST_SPEC APPIUM_PYTHON_TEST_SPEC
   * APPIUM_NODE_TEST_SPEC APPIUM_RUBY_TEST_SPEC APPI
   */
  type?: TypeListUploadsRequest;
  /**
   * An identifier that was returned from the previous call to this operation, which can be used to
   * return the next set of items in the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listUploadsRequestSchema: Schema<ListUploadsRequest> = s.object<ListUploadsRequest>(
  {
    arn: s.string(),
    type: s.optional(s.lazy(() => typeListUploadsRequestSchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
