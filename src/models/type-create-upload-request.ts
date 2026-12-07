import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The upload's upload type. Must be one of the following values: ANDROID_APP IOS_APP WEB_APP
 * EXTERNAL_DATA APPIUM_JAVA_JUNIT_TEST_PACKAGE APPIUM_JAVA_TESTNG_TEST_PACKAGE
 * APPIUM_PYTHON_TEST_PACKAGE APPIUM_NODE_TEST_PACKAGE APPIUM_RUBY_TEST_PACKAGE
 * APPIUM_WEB_JAVA_JUNIT_TEST_PACKAGE APPIUM_WEB_JAVA_TESTNG_TEST_PACKAGE
 * APPIUM_WEB_PYTHON_TEST_PACKAGE APPIUM_WEB_NODE_TEST_PACKAGE APPIUM_WEB_RUBY_TEST_PACKAGE
 * INSTRUMENTATION_TEST_PACKAGE XCTEST_TEST_PACKAGE XCTEST_UI_TEST_PACKAGE
 * APPIUM_JAVA_JUNIT_TEST_SPEC APPIUM_JAVA_TESTNG_TEST_SPEC APPIUM_PYTHON_TEST_SPEC
 * APPIUM_NODE_TEST_SPEC APPIUM_RUBY_TEST_SPE
 */
export const TypeCreateUploadRequest = {
  AndroidApp: "ANDROID_APP",
  IosApp: "IOS_APP",
  WebApp: "WEB_APP",
  ExternalData: "EXTERNAL_DATA",
  AppiumJavaJunitTestPackage: "APPIUM_JAVA_JUNIT_TEST_PACKAGE",
  AppiumJavaTestngTestPackage: "APPIUM_JAVA_TESTNG_TEST_PACKAGE",
  AppiumPythonTestPackage: "APPIUM_PYTHON_TEST_PACKAGE",
  AppiumNodeTestPackage: "APPIUM_NODE_TEST_PACKAGE",
  AppiumRubyTestPackage: "APPIUM_RUBY_TEST_PACKAGE",
  AppiumWebJavaJunitTestPackage: "APPIUM_WEB_JAVA_JUNIT_TEST_PACKAGE",
  AppiumWebJavaTestngTestPackage: "APPIUM_WEB_JAVA_TESTNG_TEST_PACKAGE",
  AppiumWebPythonTestPackage: "APPIUM_WEB_PYTHON_TEST_PACKAGE",
  AppiumWebNodeTestPackage: "APPIUM_WEB_NODE_TEST_PACKAGE",
  AppiumWebRubyTestPackage: "APPIUM_WEB_RUBY_TEST_PACKAGE",
  CalabashTestPackage: "CALABASH_TEST_PACKAGE",
  InstrumentationTestPackage: "INSTRUMENTATION_TEST_PACKAGE",
  UiautomationTestPackage: "UIAUTOMATION_TEST_PACKAGE",
  UiautomatorTestPackage: "UIAUTOMATOR_TEST_PACKAGE",
  XctestTestPackage: "XCTEST_TEST_PACKAGE",
  XctestUiTestPackage: "XCTEST_UI_TEST_PACKAGE",
  AppiumJavaJunitTestSpec: "APPIUM_JAVA_JUNIT_TEST_SPEC",
  AppiumJavaTestngTestSpec: "APPIUM_JAVA_TESTNG_TEST_SPEC",
  AppiumPythonTestSpec: "APPIUM_PYTHON_TEST_SPEC",
  AppiumNodeTestSpec: "APPIUM_NODE_TEST_SPEC",
  AppiumRubyTestSpec: "APPIUM_RUBY_TEST_SPEC",
  AppiumWebJavaJunitTestSpec: "APPIUM_WEB_JAVA_JUNIT_TEST_SPEC",
  AppiumWebJavaTestngTestSpec: "APPIUM_WEB_JAVA_TESTNG_TEST_SPEC",
  AppiumWebPythonTestSpec: "APPIUM_WEB_PYTHON_TEST_SPEC",
  AppiumWebNodeTestSpec: "APPIUM_WEB_NODE_TEST_SPEC",
  AppiumWebRubyTestSpec: "APPIUM_WEB_RUBY_TEST_SPEC",
  InstrumentationTestSpec: "INSTRUMENTATION_TEST_SPEC",
  XctestUiTestSpec: "XCTEST_UI_TEST_SPEC",
} as const;
export type TypeCreateUploadRequest =
  | (typeof TypeCreateUploadRequest)[keyof typeof TypeCreateUploadRequest]
  | (string & {});

export const typeCreateUploadRequestSchema: EnumSchema<TypeCreateUploadRequest> =
  s.enumOf<TypeCreateUploadRequest>(TypeCreateUploadRequest);
