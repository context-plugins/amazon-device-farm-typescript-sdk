import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeCreateUploadRequestSchema, type TypeCreateUploadRequest } from "./type-create-upload-request.js";

export type CreateUploadRequest = {
  /** The ARN of the project for the upload. */
  projectArn: string;
  /**
   * The upload's file name. The name should not contain any forward slashes (/). If you are
   * uploading an iOS app, the file name must end with the .ipa extension. If you are uploading an
   * Android app, the file name must end with the .apk extension. For all others, the file name must
   * end with the .zip file extension.
   */
  name: string;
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
  type: TypeCreateUploadRequest;
  /** The upload's content type (for example, application/octet-stream). */
  contentType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createUploadRequestSchema: Schema<CreateUploadRequest> = s.object<CreateUploadRequest>(
  {
    projectArn: s.string(),
    name: s.string(),
    type: typeCreateUploadRequestSchema,
    contentType: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
