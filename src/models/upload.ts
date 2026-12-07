import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { categorySchema, type Category } from "./category.js";
import { statusUploadSchema, type StatusUpload } from "./status-upload.js";
import { typeUploadSchema, type TypeUpload } from "./type-upload.js";

export type Upload = {
  /** The upload's ARN. */
  arn?: string;
  /** The upload's file name. */
  name?: string;
  /** When the upload was created. */
  created?: Date;
  /**
   * The upload's type. Must be one of the following values: ANDROID_APP IOS_APP WEB_APP
   * EXTERNAL_DATA APPIUM_JAVA_JUNIT_TEST_PACKAGE APPIUM_JAVA_TESTNG_TEST_PACKAGE
   * APPIUM_PYTHON_TEST_PACKAGE APPIUM_NODE_TEST_PACKAGE APPIUM_RUBY_TEST_PACKAGE
   * APPIUM_WEB_JAVA_JUNIT_TEST_PACKAGE APPIUM_WEB_JAVA_TESTNG_TEST_PACKAGE
   * APPIUM_WEB_PYTHON_TEST_PACKAGE APPIUM_WEB_NODE_TEST_PACKAGE APPIUM_WEB_RUBY_TEST_PACKAGE
   * INSTRUMENTATION_TEST_PACKAGE XCTEST_TEST_PACKAGE XCTEST_UI_TEST_PACKAGE
   * APPIUM_JAVA_JUNIT_TEST_SPEC APPIUM_JAVA_TESTNG_TEST_SPEC APPIUM_PYTHON_TEST_SPEC
   * APPIUM_NODE_TEST_SPEC APPIUM_RUBY_TEST_SPEC APPIU
   */
  type?: TypeUpload;
  /**
   * The upload's status. Must be one of the following values: FAILED INITIALIZED PROCESSING
   * SUCCEEDED
   */
  status?: StatusUpload;
  /** The presigned Amazon S3 URL that was used to store a file using a PUT request. */
  url?: string;
  /**
   * The upload's metadata. For example, for Android, this contains information that is parsed from
   * the manifest and is displayed in the AWS Device Farm console after the associated app is
   * uploaded.
   */
  metadata?: string;
  /** The upload's content type (for example, application/octet-stream). */
  contentType?: string;
  /** A message about the upload's result. */
  message?: string;
  /**
   * The upload's category. Allowed values include: CURATED: An upload managed by AWS Device Farm.
   * PRIVATE: An upload managed by the AWS Device Farm customer.
   */
  category?: Category;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const uploadSchema: Schema<Upload> = s.object<Upload>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    created: s.optional(s.dateTime()),
    type: s.optional(s.lazy(() => typeUploadSchema)),
    status: s.optional(s.lazy(() => statusUploadSchema)),
    url: s.optional(s.string()),
    metadata: s.optional(s.string()),
    contentType: s.optional(s.string()),
    message: s.optional(s.string()),
    category: s.optional(s.lazy(() => categorySchema)),
  },
  { additionalProperties: s.json() },
);
