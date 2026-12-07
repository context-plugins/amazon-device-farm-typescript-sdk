import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExecutionConfiguration = {
  /** The number of minutes a test run executes before it times out. */
  jobTimeoutMinutes?: number;
  /** True if account cleanup is enabled at the beginning of the test. Otherwise, false. */
  accountsCleanup?: boolean;
  /** True if app package cleanup is enabled at the beginning of the test. Otherwise, false. */
  appPackagesCleanup?: boolean;
  /** Set to true to enable video capture. Otherwise, set to false. The default is true. */
  videoCapture?: boolean;
  /**
   * When set to true, for private devices, Device Farm does not sign your app again. For public
   * devices, Device Farm always signs your apps again. For more information about how Device Farm
   * re-signs your apps, see Do you modify my app? in the AWS Device Farm FAQs.
   */
  skipAppResign?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const executionConfigurationSchema: Schema<ExecutionConfiguration> = s.object<ExecutionConfiguration>(
  {
    jobTimeoutMinutes: s.optional(s.int()),
    accountsCleanup: s.optional(s.boolean()),
    appPackagesCleanup: s.optional(s.boolean()),
    videoCapture: s.optional(s.boolean()),
    skipAppResign: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
