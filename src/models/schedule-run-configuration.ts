import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  billingMethodScheduleRunConfigurationSchema,
  type BillingMethodScheduleRunConfiguration,
} from "./billing-method-schedule-run-configuration.js";
import { customerArtifactPathsSchema, type CustomerArtifactPaths } from "./customer-artifact-paths.js";
import { deviceProxySchema, type DeviceProxy } from "./device-proxy.js";
import { environmentVariableSchema, type EnvironmentVariable } from "./environment-variable.js";
import { insightsTypeSchema, type InsightsType } from "./insights-type.js";
import { locationSchema, type Location } from "./location.js";
import { radiosSchema, type Radios } from "./radios.js";

export type ScheduleRunConfiguration = {
  /**
   * The ARN of the extra data for the run. The extra data is a .zip file that AWS Device Farm
   * extracts to external data for Android or the app's sandbox for iOS.
   */
  extraDataPackageArn?: string;
  /** Reserved for internal use. */
  networkProfileArn?: string;
  /** Information about the locale that is used for the run. */
  locale?: string;
  location?: Location;
  /** An array of ARNs for your VPC endpoint configurations. */
  vpceConfigurationArns?: string[];
  deviceProxy?: DeviceProxy;
  customerArtifactPaths?: CustomerArtifactPaths;
  radios?: Radios;
  /** A list of upload ARNs for app packages to be installed with your app. */
  auxiliaryApps?: string[];
  /**
   * Specifies the billing method for a test run: metered or unmetered. If the parameter is not
   * specified, the default value is metered. If you have purchased unmetered device slots, you must
   * set this parameter to unmetered to make use of them. Otherwise, your run counts against your
   * metered time.
   */
  billingMethod?: BillingMethodScheduleRunConfiguration;
  /** Environment variables associated with the run. */
  environmentVariables?: EnvironmentVariable[];
  /** An IAM role to be assumed by the test host for the run. */
  executionRoleArn?: string;
  /**
   * The types of insights to generate for a run. If you do not specify a value, the default is
   * TEST_REPORT for runs that support insights. Specify NONE if you do not want the service to
   * generate insights for the run. You cannot combine NONE with any other value. Insights are
   * supported for custom mode runs of all test types except Appium Ruby and Appium Web Ruby.
   */
  insightsTypes?: InsightsType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduleRunConfigurationSchema: Schema<ScheduleRunConfiguration> =
  s.object<ScheduleRunConfiguration>(
    {
      extraDataPackageArn: s.optional(s.string()),
      networkProfileArn: s.optional(s.string()),
      locale: s.optional(s.string()),
      location: s.optional(s.lazy(() => locationSchema)),
      vpceConfigurationArns: s.optional(s.array(s.string())),
      deviceProxy: s.optional(s.lazy(() => deviceProxySchema)),
      customerArtifactPaths: s.optional(s.lazy(() => customerArtifactPathsSchema)),
      radios: s.optional(s.lazy(() => radiosSchema)),
      auxiliaryApps: s.optional(s.array(s.string())),
      billingMethod: s.optional(s.lazy(() => billingMethodScheduleRunConfigurationSchema)),
      environmentVariables: s.optional(s.array(s.lazy(() => environmentVariableSchema))),
      executionRoleArn: s.optional(s.string()),
      insightsTypes: s.optional(s.array(s.lazy(() => insightsTypeSchema))),
    },
    { additionalProperties: s.json() },
  );
