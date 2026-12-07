import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The test type for the specified device pool. Allowed values include the following: BUILTIN_FUZZ.
 * APPIUM_JAVA_JUNIT. APPIUM_JAVA_TESTNG. APPIUM_PYTHON. APPIUM_NODE. APPIUM_RUBY.
 * APPIUM_WEB_JAVA_JUNIT. APPIUM_WEB_JAVA_TESTNG. APPIUM_WEB_PYTHON. APPIUM_WEB_NODE.
 * APPIUM_WEB_RUBY. INSTRUMENTATION. XCTEST. XCTEST_UI.
 */
export const TestType = {
  BuiltinFuzz: "BUILTIN_FUZZ",
  AppiumJavaJunit: "APPIUM_JAVA_JUNIT",
  AppiumJavaTestng: "APPIUM_JAVA_TESTNG",
  AppiumPython: "APPIUM_PYTHON",
  AppiumNode: "APPIUM_NODE",
  AppiumRuby: "APPIUM_RUBY",
  AppiumWebJavaJunit: "APPIUM_WEB_JAVA_JUNIT",
  AppiumWebJavaTestng: "APPIUM_WEB_JAVA_TESTNG",
  AppiumWebPython: "APPIUM_WEB_PYTHON",
  AppiumWebNode: "APPIUM_WEB_NODE",
  AppiumWebRuby: "APPIUM_WEB_RUBY",
  Instrumentation: "INSTRUMENTATION",
  Xctest: "XCTEST",
  XctestUi: "XCTEST_UI",
} as const;
export type TestType = (typeof TestType)[keyof typeof TestType] | (string & {});

export const testTypeSchema: EnumSchema<TestType> = s.enumOf<TestType>(TestType);
