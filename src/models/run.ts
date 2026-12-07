import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { billingMethodRunSchema, type BillingMethodRun } from "./billing-method-run.js";
import { countersSchema, type Counters } from "./counters.js";
import { customerArtifactPathsSchema, type CustomerArtifactPaths } from "./customer-artifact-paths.js";
import { deviceMinutesSchema, type DeviceMinutes } from "./device-minutes.js";
import { deviceProxySchema, type DeviceProxy } from "./device-proxy.js";
import { deviceSelectionResultSchema, type DeviceSelectionResult } from "./device-selection-result.js";
import { environmentVariableSchema, type EnvironmentVariable } from "./environment-variable.js";
import { insightsTypeSchema, type InsightsType } from "./insights-type.js";
import { locationSchema, type Location } from "./location.js";
import { networkProfileSchema, type NetworkProfile } from "./network-profile.js";
import { platformRunSchema, type PlatformRun } from "./platform-run.js";
import { radiosSchema, type Radios } from "./radios.js";
import { resultCodeSchema, type ResultCode } from "./result-code.js";
import { resultRunSchema, type ResultRun } from "./result-run.js";
import { runInsightsSchema, type RunInsights } from "./run-insights.js";
import { statusRunSchema, type StatusRun } from "./status-run.js";
import { typeRunSchema, type TypeRun } from "./type-run.js";
import { vpcConfigSchema, type VpcConfig } from "./vpc-config.js";

export type Run = {
  /** The run's ARN. */
  arn?: string;
  /** The run's name. */
  name?: string;
  /**
   * The run's type. Must be one of the following values: BUILTIN_FUZZ APPIUM_JAVA_JUNIT
   * APPIUM_JAVA_TESTNG APPIUM_PYTHON APPIUM_NODE APPIUM_RUBY APPIUM_WEB_JAVA_JUNIT
   * APPIUM_WEB_JAVA_TESTNG APPIUM_WEB_PYTHON APPIUM_WEB_NODE APPIUM_WEB_RUBY INSTRUMENTATION XCTEST
   * XCTEST_UI
   */
  type?: TypeRun;
  /** The run's platform. Allowed values include: ANDROID IOS */
  platform?: PlatformRun;
  /** When the run was created. */
  created?: Date;
  /**
   * The run's status. Allowed values include: PENDING PENDING_CONCURRENCY PENDING_DEVICE PROCESSING
   * SCHEDULING PREPARING RUNNING COMPLETED STOPPING
   */
  status?: StatusRun;
  /**
   * The run's result. Allowed values include: PENDING PASSED WARNED FAILED SKIPPED ERRORED STOPPED
   */
  result?: ResultRun;
  /** The run's start time. */
  started?: Date;
  /** The run's stop time. */
  stopped?: Date;
  counters?: Counters;
  /** A message about the run's result. */
  message?: string;
  /** The total number of jobs for the run. */
  totalJobs?: number;
  /** The total number of completed jobs. */
  completedJobs?: number;
  /**
   * Specifies the billing method for a test run: metered or unmetered. If the parameter is not
   * specified, the default value is metered. If you have unmetered device slots, you must set this
   * to unmetered to use them. Otherwise, the run is counted toward metered device minutes.
   */
  billingMethod?: BillingMethodRun;
  deviceMinutes?: DeviceMinutes;
  networkProfile?: NetworkProfile;
  deviceProxy?: DeviceProxy;
  /**
   * Read-only URL for an object in an S3 bucket where you can get the parsing results of the test
   * package. If the test package doesn't parse, the reason why it doesn't parse appears in the file
   * that this URL points to.
   */
  parsingResultUrl?: string;
  /**
   * Supporting field for the result field. Set only if result is SKIPPED. PARSING_FAILED if the
   * result is skipped because of test package parsing failure.
   */
  resultCode?: ResultCode;
  /**
   * For fuzz tests, this is a seed to use for randomizing the UI fuzz test. Using the same seed
   * value between tests ensures identical event sequences.
   */
  seed?: number;
  /** An app to upload or that has been uploaded. */
  appUpload?: string;
  /**
   * For fuzz tests, this is the number of events, between 1 and 10000, that the UI fuzz test should
   * perform.
   */
  eventCount?: number;
  /** The number of minutes the job executes before it times out. */
  jobTimeoutMinutes?: number;
  /** The ARN of the device pool for the run. */
  devicePoolArn?: string;
  /** Information about the locale that is used for the run. */
  locale?: string;
  radios?: Radios;
  location?: Location;
  customerArtifactPaths?: CustomerArtifactPaths;
  /** The Device Farm console URL for the recording of the run. */
  webUrl?: string;
  /**
   * When set to true, for private devices, Device Farm does not sign your app again. For public
   * devices, Device Farm always signs your apps again. For more information about how Device Farm
   * re-signs your apps, see Do you modify my app? in the AWS Device Farm FAQs.
   */
  skipAppResign?: boolean;
  /** The ARN of the YAML-formatted test specification for the run. */
  testSpecArn?: string;
  /**
   * The ARN of the test package the run was scheduled with. This field is not returned for test
   * types that do not use a test package, such as BUILTIN_FUZZ.
   */
  testPackageArn?: string;
  deviceSelectionResult?: DeviceSelectionResult;
  vpcConfig?: VpcConfig;
  /** The IAM role associated with the run. */
  executionRoleArn?: string;
  /** Environment variables associated with the run. */
  environmentVariables?: EnvironmentVariable[];
  /** The types of insights requested for the run. */
  insightsTypes?: InsightsType[];
  insights?: RunInsights;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runSchema: Schema<Run> = s.object<Run>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeRunSchema)),
    platform: s.optional(s.lazy(() => platformRunSchema)),
    created: s.optional(s.dateTime()),
    status: s.optional(s.lazy(() => statusRunSchema)),
    result: s.optional(s.lazy(() => resultRunSchema)),
    started: s.optional(s.dateTime()),
    stopped: s.optional(s.dateTime()),
    counters: s.optional(s.lazy(() => countersSchema)),
    message: s.optional(s.string()),
    totalJobs: s.optional(s.int()),
    completedJobs: s.optional(s.int()),
    billingMethod: s.optional(s.lazy(() => billingMethodRunSchema)),
    deviceMinutes: s.optional(s.lazy(() => deviceMinutesSchema)),
    networkProfile: s.optional(s.lazy(() => networkProfileSchema)),
    deviceProxy: s.optional(s.lazy(() => deviceProxySchema)),
    parsingResultUrl: s.optional(s.string()),
    resultCode: s.optional(s.lazy(() => resultCodeSchema)),
    seed: s.optional(s.int()),
    appUpload: s.optional(s.string()),
    eventCount: s.optional(s.int()),
    jobTimeoutMinutes: s.optional(s.int()),
    devicePoolArn: s.optional(s.string()),
    locale: s.optional(s.string()),
    radios: s.optional(s.lazy(() => radiosSchema)),
    location: s.optional(s.lazy(() => locationSchema)),
    customerArtifactPaths: s.optional(s.lazy(() => customerArtifactPathsSchema)),
    webUrl: s.optional(s.string()),
    skipAppResign: s.optional(s.boolean()),
    testSpecArn: s.optional(s.string()),
    testPackageArn: s.optional(s.string()),
    deviceSelectionResult: s.optional(s.lazy(() => deviceSelectionResultSchema)),
    vpcConfig: s.optional(s.lazy(() => vpcConfigSchema)),
    executionRoleArn: s.optional(s.string()),
    environmentVariables: s.optional(s.array(s.lazy(() => environmentVariableSchema))),
    insightsTypes: s.optional(s.array(s.lazy(() => insightsTypeSchema))),
    insights: s.optional(s.lazy(() => runInsightsSchema)),
  },
  { additionalProperties: s.json() },
);
