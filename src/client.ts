import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { ApiError, type Declared, type Undeclared } from "./core/api-error.js";
import type { ApiPromise } from "./core/api-promise.js";
import type { RequestOptions } from "./core/api-request.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import type { ErrorDecoders } from "./core/response-decoder.js";
import * as host from "./core/runtime-environment.js";
import { uuid } from "./core/uuid.js";
import * as s from "./core/validation/index.js";
import {
  xAmzTargetCreateInstanceProfileSchema,
  type XAmzTargetCreateInstanceProfile,
} from "./models/xamz-target-create-instance-profile.js";
import {
  xAmzTargetCreateNetworkProfileSchema,
  type XAmzTargetCreateNetworkProfile,
} from "./models/xamz-target-create-network-profile.js";
import {
  xAmzTargetCreateProjectSchema,
  type XAmzTargetCreateProject,
} from "./models/xamz-target-create-project.js";
import {
  xAmzTargetCreateRemoteAccessSessionSchema,
  type XAmzTargetCreateRemoteAccessSession,
} from "./models/xamz-target-create-remote-access-session.js";
import {
  xAmzTargetCreateTestGridProjectSchema,
  type XAmzTargetCreateTestGridProject,
} from "./models/xamz-target-create-test-grid-project.js";
import {
  xAmzTargetCreateTestGridUrlSchema,
  type XAmzTargetCreateTestGridUrl,
} from "./models/xamz-target-create-test-grid-url.js";
import {
  xAmzTargetCreateUploadSchema,
  type XAmzTargetCreateUpload,
} from "./models/xamz-target-create-upload.js";
import {
  xAmzTargetCreateVpceConfigurationSchema,
  type XAmzTargetCreateVpceConfiguration,
} from "./models/xamz-target-create-vpce-configuration.js";
import {
  xAmzTargetDeleteDevicePoolSchema,
  type XAmzTargetDeleteDevicePool,
} from "./models/xamz-target-delete-device-pool.js";
import {
  xAmzTargetDeleteInstanceProfileSchema,
  type XAmzTargetDeleteInstanceProfile,
} from "./models/xamz-target-delete-instance-profile.js";
import {
  xAmzTargetDeleteNetworkProfileSchema,
  type XAmzTargetDeleteNetworkProfile,
} from "./models/xamz-target-delete-network-profile.js";
import {
  xAmzTargetDeleteProjectSchema,
  type XAmzTargetDeleteProject,
} from "./models/xamz-target-delete-project.js";
import {
  xAmzTargetDeleteRemoteAccessSessionSchema,
  type XAmzTargetDeleteRemoteAccessSession,
} from "./models/xamz-target-delete-remote-access-session.js";
import { xAmzTargetDeleteRunSchema, type XAmzTargetDeleteRun } from "./models/xamz-target-delete-run.js";
import {
  xAmzTargetDeleteTestGridProjectSchema,
  type XAmzTargetDeleteTestGridProject,
} from "./models/xamz-target-delete-test-grid-project.js";
import {
  xAmzTargetDeleteUploadSchema,
  type XAmzTargetDeleteUpload,
} from "./models/xamz-target-delete-upload.js";
import {
  xAmzTargetDeleteVpceConfigurationSchema,
  type XAmzTargetDeleteVpceConfiguration,
} from "./models/xamz-target-delete-vpce-configuration.js";
import {
  xAmzTargetGetAccountSettingsSchema,
  type XAmzTargetGetAccountSettings,
} from "./models/xamz-target-get-account-settings.js";
import {
  xAmzTargetGetDeviceInstanceSchema,
  type XAmzTargetGetDeviceInstance,
} from "./models/xamz-target-get-device-instance.js";
import {
  xAmzTargetGetDevicePoolCompatibilitySchema,
  type XAmzTargetGetDevicePoolCompatibility,
} from "./models/xamz-target-get-device-pool-compatibility.js";
import {
  xAmzTargetGetDevicePoolSchema,
  type XAmzTargetGetDevicePool,
} from "./models/xamz-target-get-device-pool.js";
import { xAmzTargetGetDeviceSchema, type XAmzTargetGetDevice } from "./models/xamz-target-get-device.js";
import {
  xAmzTargetGetInstanceProfileSchema,
  type XAmzTargetGetInstanceProfile,
} from "./models/xamz-target-get-instance-profile.js";
import { xAmzTargetGetJobSchema, type XAmzTargetGetJob } from "./models/xamz-target-get-job.js";
import {
  xAmzTargetGetNetworkProfileSchema,
  type XAmzTargetGetNetworkProfile,
} from "./models/xamz-target-get-network-profile.js";
import {
  xAmzTargetGetOfferingStatusSchema,
  type XAmzTargetGetOfferingStatus,
} from "./models/xamz-target-get-offering-status.js";
import { xAmzTargetGetProjectSchema, type XAmzTargetGetProject } from "./models/xamz-target-get-project.js";
import {
  xAmzTargetGetRemoteAccessSessionSchema,
  type XAmzTargetGetRemoteAccessSession,
} from "./models/xamz-target-get-remote-access-session.js";
import { xAmzTargetGetRunSchema, type XAmzTargetGetRun } from "./models/xamz-target-get-run.js";
import { xAmzTargetGetSuiteSchema, type XAmzTargetGetSuite } from "./models/xamz-target-get-suite.js";
import {
  xAmzTargetGetTestGridProjectSchema,
  type XAmzTargetGetTestGridProject,
} from "./models/xamz-target-get-test-grid-project.js";
import {
  xAmzTargetGetTestGridSessionSchema,
  type XAmzTargetGetTestGridSession,
} from "./models/xamz-target-get-test-grid-session.js";
import { xAmzTargetGetTestSchema, type XAmzTargetGetTest } from "./models/xamz-target-get-test.js";
import { xAmzTargetGetUploadSchema, type XAmzTargetGetUpload } from "./models/xamz-target-get-upload.js";
import {
  xAmzTargetGetVpceConfigurationSchema,
  type XAmzTargetGetVpceConfiguration,
} from "./models/xamz-target-get-vpce-configuration.js";
import {
  xAmzTargetInstallToRemoteAccessSessionSchema,
  type XAmzTargetInstallToRemoteAccessSession,
} from "./models/xamz-target-install-to-remote-access-session.js";
import {
  xAmzTargetListArtifactsSchema,
  type XAmzTargetListArtifacts,
} from "./models/xamz-target-list-artifacts.js";
import {
  xAmzTargetListDeviceInstancesSchema,
  type XAmzTargetListDeviceInstances,
} from "./models/xamz-target-list-device-instances.js";
import {
  xAmzTargetListDevicePoolsSchema,
  type XAmzTargetListDevicePools,
} from "./models/xamz-target-list-device-pools.js";
import {
  xAmzTargetListDevicesSchema,
  type XAmzTargetListDevices,
} from "./models/xamz-target-list-devices.js";
import {
  xAmzTargetListInstanceProfilesSchema,
  type XAmzTargetListInstanceProfiles,
} from "./models/xamz-target-list-instance-profiles.js";
import { xAmzTargetListJobsSchema, type XAmzTargetListJobs } from "./models/xamz-target-list-jobs.js";
import {
  xAmzTargetListNetworkProfilesSchema,
  type XAmzTargetListNetworkProfiles,
} from "./models/xamz-target-list-network-profiles.js";
import {
  xAmzTargetListOfferingPromotionsSchema,
  type XAmzTargetListOfferingPromotions,
} from "./models/xamz-target-list-offering-promotions.js";
import {
  xAmzTargetListOfferingTransactionsSchema,
  type XAmzTargetListOfferingTransactions,
} from "./models/xamz-target-list-offering-transactions.js";
import {
  xAmzTargetListOfferingsSchema,
  type XAmzTargetListOfferings,
} from "./models/xamz-target-list-offerings.js";
import {
  xAmzTargetListProjectsSchema,
  type XAmzTargetListProjects,
} from "./models/xamz-target-list-projects.js";
import {
  xAmzTargetListRemoteAccessSessionsSchema,
  type XAmzTargetListRemoteAccessSessions,
} from "./models/xamz-target-list-remote-access-sessions.js";
import { xAmzTargetListRunsSchema, type XAmzTargetListRuns } from "./models/xamz-target-list-runs.js";
import {
  xAmzTargetListSamplesSchema,
  type XAmzTargetListSamples,
} from "./models/xamz-target-list-samples.js";
import { xAmzTargetListSuitesSchema, type XAmzTargetListSuites } from "./models/xamz-target-list-suites.js";
import {
  xAmzTargetListTagsForResourceSchema,
  type XAmzTargetListTagsForResource,
} from "./models/xamz-target-list-tags-for-resource.js";
import {
  xAmzTargetListTestGridProjectsSchema,
  type XAmzTargetListTestGridProjects,
} from "./models/xamz-target-list-test-grid-projects.js";
import {
  xAmzTargetListTestGridSessionActionsSchema,
  type XAmzTargetListTestGridSessionActions,
} from "./models/xamz-target-list-test-grid-session-actions.js";
import {
  xAmzTargetListTestGridSessionArtifactsSchema,
  type XAmzTargetListTestGridSessionArtifacts,
} from "./models/xamz-target-list-test-grid-session-artifacts.js";
import {
  xAmzTargetListTestGridSessionsSchema,
  type XAmzTargetListTestGridSessions,
} from "./models/xamz-target-list-test-grid-sessions.js";
import { xAmzTargetListTestsSchema, type XAmzTargetListTests } from "./models/xamz-target-list-tests.js";
import {
  xAmzTargetListUniqueProblemsSchema,
  type XAmzTargetListUniqueProblems,
} from "./models/xamz-target-list-unique-problems.js";
import {
  xAmzTargetListUploadsSchema,
  type XAmzTargetListUploads,
} from "./models/xamz-target-list-uploads.js";
import {
  xAmzTargetListVpceConfigurationsSchema,
  type XAmzTargetListVpceConfigurations,
} from "./models/xamz-target-list-vpce-configurations.js";
import {
  xAmzTargetPurchaseOfferingSchema,
  type XAmzTargetPurchaseOffering,
} from "./models/xamz-target-purchase-offering.js";
import {
  xAmzTargetRenewOfferingSchema,
  type XAmzTargetRenewOffering,
} from "./models/xamz-target-renew-offering.js";
import {
  xAmzTargetScheduleRunSchema,
  type XAmzTargetScheduleRun,
} from "./models/xamz-target-schedule-run.js";
import { xAmzTargetStopJobSchema, type XAmzTargetStopJob } from "./models/xamz-target-stop-job.js";
import {
  xAmzTargetStopRemoteAccessSessionSchema,
  type XAmzTargetStopRemoteAccessSession,
} from "./models/xamz-target-stop-remote-access-session.js";
import { xAmzTargetStopRunSchema, type XAmzTargetStopRun } from "./models/xamz-target-stop-run.js";
import {
  xAmzTargetTagResourceSchema,
  type XAmzTargetTagResource,
} from "./models/xamz-target-tag-resource.js";
import {
  xAmzTargetUntagResourceSchema,
  type XAmzTargetUntagResource,
} from "./models/xamz-target-untag-resource.js";
import {
  xAmzTargetUpdateDeviceInstanceSchema,
  type XAmzTargetUpdateDeviceInstance,
} from "./models/xamz-target-update-device-instance.js";
import {
  xAmzTargetUpdateDevicePoolSchema,
  type XAmzTargetUpdateDevicePool,
} from "./models/xamz-target-update-device-pool.js";
import {
  xAmzTargetUpdateInstanceProfileSchema,
  type XAmzTargetUpdateInstanceProfile,
} from "./models/xamz-target-update-instance-profile.js";
import {
  xAmzTargetUpdateNetworkProfileSchema,
  type XAmzTargetUpdateNetworkProfile,
} from "./models/xamz-target-update-network-profile.js";
import {
  xAmzTargetUpdateProjectSchema,
  type XAmzTargetUpdateProject,
} from "./models/xamz-target-update-project.js";
import {
  xAmzTargetUpdateTestGridProjectSchema,
  type XAmzTargetUpdateTestGridProject,
} from "./models/xamz-target-update-test-grid-project.js";
import {
  xAmzTargetUpdateUploadSchema,
  type XAmzTargetUpdateUpload,
} from "./models/xamz-target-update-upload.js";
import {
  xAmzTargetUpdateVpceConfigurationSchema,
  type XAmzTargetUpdateVpceConfiguration,
} from "./models/xamz-target-update-vpce-configuration.js";
import { xAmzTargetSchema, type XAmzTarget } from "./models/xamz-target.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for AWS Device Farm. 77 operation(s).
 */
export class AwsDeviceFarmAwsDeviceFarmApiClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AWS_DEVICE_FARM_AWS_DEVICE_FARM_API_LOG"),
      defaultHeaders: [
        {
          name: "User-Agent",
          value: "AwsDeviceFarmAwsDeviceFarmApiClient/0.1.0 TypeScript",
          schema: s.string(),
        },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  /**
   * Create Device Pool
   *
   * @remarks
   * Creates a device pool.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.CreateDevicePoolError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createDevicePool(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.CreateDevicePoolRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.CreateDevicePoolError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateDevicePool"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.CreateDevicePoolError,
      },
      options,
    );
  }

  /**
   * Create Instance Profile
   *
   * @remarks
   * Creates a profile that can be applied to one or more private fleet device instances.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.CreateInstanceProfileError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createInstanceProfile(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.CreateInstanceProfileRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.CreateInstanceProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateInstanceProfile"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateInstanceProfileSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.CreateInstanceProfileError,
      },
      options,
    );
  }

  /**
   * Create Network Profile
   *
   * @remarks
   * Creates a network profile.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.CreateNetworkProfileError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createNetworkProfile(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.CreateNetworkProfileRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.CreateNetworkProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateNetworkProfile"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateNetworkProfileSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.CreateNetworkProfileError,
      },
      options,
    );
  }

  /**
   * Create Project
   *
   * @remarks
   * Creates a project.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.CreateProjectError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createProject(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.CreateProjectRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.CreateProjectError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateProject"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateProjectSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.CreateProjectError,
      },
      options,
    );
  }

  /**
   * Create Remote Access Session
   *
   * @remarks
   * Specifies and starts a remote access session.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.CreateRemoteAccessSessionError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createRemoteAccessSession(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.CreateRemoteAccessSessionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.CreateRemoteAccessSessionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateRemoteAccessSession"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCreateRemoteAccessSessionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.CreateRemoteAccessSessionError,
      },
      options,
    );
  }

  /**
   * Create Test Grid Project
   *
   * @remarks
   * Creates a Selenium testing project. Projects are used to track TestGridSession instances.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.CreateTestGridProjectError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createTestGridProject(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.CreateTestGridProjectRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.CreateTestGridProjectError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateTestGridProject"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateTestGridProjectSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.CreateTestGridProjectError,
      },
      options,
    );
  }

  /**
   * Create Test Grid Url
   *
   * @remarks
   * Creates a signed, short-term URL that can be passed to a Selenium RemoteWebDriver constructor.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.CreateTestGridUrlError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createTestGridUrl(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.CreateTestGridUrlRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.CreateTestGridUrlError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateTestGridUrl"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateTestGridUrlSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.CreateTestGridUrlError,
      },
      options,
    );
  }

  /**
   * Create Upload
   *
   * @remarks
   * Uploads an app or test scripts.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.CreateUploadError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createUpload(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.CreateUploadRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.CreateUploadError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateUpload"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateUploadSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.CreateUploadError,
      },
      options,
    );
  }

  /**
   * Create VPCEConfiguration
   *
   * @remarks
   * Creates a configuration record in Device Farm for your Amazon Virtual Private Cloud (VPC)
   * endpoint.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.CreateVpceConfigurationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createVpceConfiguration(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.CreateVpceConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.CreateVpceConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateVPCEConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCreateVpceConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.CreateVpceConfigurationError,
      },
      options,
    );
  }

  /**
   * Delete Device Pool
   *
   * @remarks
   * Deletes a device pool given the pool ARN. Does not allow deletion of curated pools owned by the
   * system.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.DeleteDevicePoolError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteDevicePool(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.DeleteDevicePoolRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.DeleteDevicePoolError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteDevicePool"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteDevicePoolSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.DeleteDevicePoolError,
      },
      options,
    );
  }

  /**
   * Delete Instance Profile
   *
   * @remarks
   * Deletes a profile that can be applied to one or more private device instances.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.DeleteInstanceProfileError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteInstanceProfile(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.DeleteInstanceProfileRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.DeleteInstanceProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteInstanceProfile"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteInstanceProfileSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.DeleteInstanceProfileError,
      },
      options,
    );
  }

  /**
   * Delete Network Profile
   *
   * @remarks
   * Deletes a network profile.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.DeleteNetworkProfileError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteNetworkProfile(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.DeleteNetworkProfileRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.DeleteNetworkProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteNetworkProfile"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteNetworkProfileSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.DeleteNetworkProfileError,
      },
      options,
    );
  }

  /**
   * Delete Project
   *
   * @remarks
   * Deletes an AWS Device Farm project, given the project ARN. You cannot delete a project if it
   * has an active run or session. You cannot undo this operation.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.DeleteProjectError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteProject(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.DeleteProjectRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.DeleteProjectError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteProject"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteProjectSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.DeleteProjectError,
      },
      options,
    );
  }

  /**
   * Delete Remote Access Session
   *
   * @remarks
   * Deletes a completed remote access session and its results. You cannot delete a remote access
   * session if it is still active. You cannot undo this operation.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.DeleteRemoteAccessSessionError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteRemoteAccessSession(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.DeleteRemoteAccessSessionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.DeleteRemoteAccessSessionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteRemoteAccessSession"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteRemoteAccessSessionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.DeleteRemoteAccessSessionError,
      },
      options,
    );
  }

  /**
   * Delete Run
   *
   * @remarks
   * Deletes the run, given the run ARN. You cannot delete a run if it is still active. You cannot
   * undo this operation.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.DeleteRunError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteRun(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.DeleteRunRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.DeleteRunError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteRun"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteRunSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.DeleteRunError,
      },
      options,
    );
  }

  /**
   * Delete Test Grid Project
   *
   * @remarks
   * Deletes a Selenium testing project and all content generated under it. You cannot delete a
   * project if it has active sessions. You cannot undo this operation.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.DeleteTestGridProjectError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteTestGridProject(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.DeleteTestGridProjectRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.DeleteTestGridProjectError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteTestGridProject"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteTestGridProjectSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.DeleteTestGridProjectError,
      },
      options,
    );
  }

  /**
   * Delete Upload
   *
   * @remarks
   * Deletes an upload given the upload ARN.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.DeleteUploadError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteUpload(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.DeleteUploadRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.DeleteUploadError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteUpload"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteUploadSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.DeleteUploadError,
      },
      options,
    );
  }

  /**
   * Delete VPCEConfiguration
   *
   * @remarks
   * Deletes a configuration for your Amazon Virtual Private Cloud (VPC) endpoint.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.DeleteVpceConfigurationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteVpceConfiguration(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.DeleteVpceConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.DeleteVpceConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteVPCEConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteVpceConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.DeleteVpceConfigurationError,
      },
      options,
    );
  }

  /**
   * Get Account Settings
   *
   * @remarks
   * Returns the number of unmetered iOS or unmetered Android devices that have been purchased by
   * the account.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.GetAccountSettingsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getAccountSettings(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.GetAccountSettingsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetAccountSettingsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetAccountSettings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetAccountSettingsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.GetAccountSettingsError,
      },
      options,
    );
  }

  /**
   * Get Device
   *
   * @remarks
   * Gets information about a unique device type.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.GetDeviceError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getDevice(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.GetDeviceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetDeviceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetDevice"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetDeviceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.GetDeviceError,
      },
      options,
    );
  }

  /**
   * Get Device Instance
   *
   * @remarks
   * Returns information about a device instance that belongs to a private device fleet.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.GetDeviceInstanceError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getDeviceInstance(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.GetDeviceInstanceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetDeviceInstanceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetDeviceInstance"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetDeviceInstanceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.GetDeviceInstanceError,
      },
      options,
    );
  }

  /**
   * Get Device Pool
   *
   * @remarks
   * Gets information about a device pool.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.GetDevicePoolError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getDevicePool(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.GetDevicePoolRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetDevicePoolError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetDevicePool"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetDevicePoolSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.GetDevicePoolError,
      },
      options,
    );
  }

  /**
   * Get Device Pool Compatibility
   *
   * @remarks
   * Gets information about compatibility with a device pool.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.GetDevicePoolCompatibilityError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getDevicePoolCompatibility(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.GetDevicePoolCompatibilityRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetDevicePoolCompatibilityError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetDevicePoolCompatibility"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetDevicePoolCompatibilitySchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.GetDevicePoolCompatibilityError,
      },
      options,
    );
  }

  /**
   * Get Instance Profile
   *
   * @remarks
   * Returns information about the specified instance profile.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.GetInstanceProfileError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getInstanceProfile(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.GetInstanceProfileRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetInstanceProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetInstanceProfile"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetInstanceProfileSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.GetInstanceProfileError,
      },
      options,
    );
  }

  /**
   * Get Job
   *
   * @remarks
   * Gets information about a job.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.GetJobError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getJob(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.GetJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetJobSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.GetJobError,
      },
      options,
    );
  }

  /**
   * Get Network Profile
   *
   * @remarks
   * Returns information about a network profile.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.GetNetworkProfileError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getNetworkProfile(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.GetNetworkProfileRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetNetworkProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetNetworkProfile"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetNetworkProfileSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.GetNetworkProfileError,
      },
      options,
    );
  }

  /**
   * Get Offering Status
   *
   * @remarks
   * Gets the current status and future status of all offerings purchased by an AWS account. The
   * response indicates how many offerings are currently available and the offerings that will be
   * available in the next period. The API returns a NotEligible error if the user is not permitted
   * to invoke the operation. If you must be able to invoke this operation, contact
   * aws-devicefarm-support@amazon.com.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.GetOfferingStatusError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getOfferingStatus(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.GetOfferingStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetOfferingStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetOfferingStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetOfferingStatusSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.GetOfferingStatusError,
      },
      options,
    );
  }

  /**
   * Get Project
   *
   * @remarks
   * Gets information about a project.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.GetProjectError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getProject(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.GetProjectRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetProjectError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetProject"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetProjectSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.GetProjectError,
      },
      options,
    );
  }

  /**
   * Get Remote Access Session
   *
   * @remarks
   * Returns a link to a currently running remote access session.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.GetRemoteAccessSessionError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getRemoteAccessSession(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.GetRemoteAccessSessionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetRemoteAccessSessionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetRemoteAccessSession"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetRemoteAccessSessionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.GetRemoteAccessSessionError,
      },
      options,
    );
  }

  /**
   * Get Run
   *
   * @remarks
   * Gets information about a run.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.GetRunError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getRun(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.GetRunRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetRunError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetRun"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetRunSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.GetRunError,
      },
      options,
    );
  }

  /**
   * Get Suite
   *
   * @remarks
   * Gets information about a suite.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.GetSuiteError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getSuite(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.GetSuiteRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetSuiteError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetSuite"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetSuiteSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.GetSuiteError,
      },
      options,
    );
  }

  /**
   * Get Test
   *
   * @remarks
   * Gets information about a test.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.GetTestError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getTest(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.GetTestRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetTestError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetTest"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetTestSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.GetTestError,
      },
      options,
    );
  }

  /**
   * Get Test Grid Project
   *
   * @remarks
   * Retrieves information about a Selenium testing project.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.GetTestGridProjectError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getTestGridProject(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.GetTestGridProjectRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetTestGridProjectError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetTestGridProject"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetTestGridProjectSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.GetTestGridProjectError,
      },
      options,
    );
  }

  /**
   * Get Test Grid Session
   *
   * @remarks
   * A session is an instance of a browser created through a RemoteWebDriver with the URL from
   * CreateTestGridUrlResult. You can use the following to look up sessions: The session ARN. The
   * project ARN and a session ID.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.GetTestGridSessionError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getTestGridSession(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.GetTestGridSessionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetTestGridSessionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetTestGridSession"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetTestGridSessionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.GetTestGridSessionError,
      },
      options,
    );
  }

  /**
   * Get Upload
   *
   * @remarks
   * Gets information about an upload.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.GetUploadError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getUpload(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.GetUploadRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetUploadError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetUpload"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetUploadSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.GetUploadError,
      },
      options,
    );
  }

  /**
   * Get VPCEConfiguration
   *
   * @remarks
   * Returns information about the configuration settings for your Amazon Virtual Private Cloud
   * (VPC) endpoint.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.GetVpceConfigurationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getVpceConfiguration(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.GetVpceConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.GetVpceConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetVPCEConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetVpceConfigurationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.GetVpceConfigurationError,
      },
      options,
    );
  }

  /**
   * Install To Remote Access Session
   *
   * @remarks
   * Installs an application to the device in a remote access session. For Android applications, the
   * file must be in .apk format. For iOS applications, the file must be in .ipa format.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.InstallToRemoteAccessSessionError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  installToRemoteAccessSession(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.InstallToRemoteAccessSessionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.InstallToRemoteAccessSessionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#InstallToRemoteAccessSession"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetInstallToRemoteAccessSessionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.InstallToRemoteAccessSessionError,
      },
      options,
    );
  }

  /**
   * List Artifacts
   *
   * @remarks
   * Gets information about artifacts.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.ListArtifactsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listArtifacts(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.ListArtifactsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListArtifactsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListArtifacts"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListArtifactsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.ListArtifactsError,
      },
      options,
    );
  }

  /**
   * List Device Instances
   *
   * @remarks
   * Returns information about the private device instances associated with one or more AWS
   * accounts.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.ListDeviceInstancesError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listDeviceInstances(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.ListDeviceInstancesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListDeviceInstancesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListDeviceInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListDeviceInstancesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.ListDeviceInstancesError,
      },
      options,
    );
  }

  /**
   * List Device Pools
   *
   * @remarks
   * Gets information about device pools.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.ListDevicePoolsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listDevicePools(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.ListDevicePoolsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListDevicePoolsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListDevicePools"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListDevicePoolsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.ListDevicePoolsError,
      },
      options,
    );
  }

  /**
   * List Devices
   *
   * @remarks
   * Gets information about unique device types.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.ListDevicesError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listDevices(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.ListDevicesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListDevicesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListDevices"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListDevicesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.ListDevicesError,
      },
      options,
    );
  }

  /**
   * List Instance Profiles
   *
   * @remarks
   * Returns information about all the instance profiles in an AWS account.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.ListInstanceProfilesError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listInstanceProfiles(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.ListInstanceProfilesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListInstanceProfilesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListInstanceProfiles"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListInstanceProfilesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.ListInstanceProfilesError,
      },
      options,
    );
  }

  /**
   * List Jobs
   *
   * @remarks
   * Gets information about jobs for a given test run.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.ListJobsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listJobs(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.ListJobsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListJobsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListJobs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListJobsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.ListJobsError,
      },
      options,
    );
  }

  /**
   * List Network Profiles
   *
   * @remarks
   * Returns the list of available network profiles.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.ListNetworkProfilesError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listNetworkProfiles(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.ListNetworkProfilesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListNetworkProfilesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListNetworkProfiles"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListNetworkProfilesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.ListNetworkProfilesError,
      },
      options,
    );
  }

  /**
   * List Offering Promotions
   *
   * @remarks
   * Returns a list of offering promotions. Each offering promotion record contains the ID and
   * description of the promotion. The API returns a NotEligible error if the caller is not
   * permitted to invoke the operation. Contact aws-devicefarm-support@amazon.com if you must be
   * able to invoke this operation.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.ListOfferingPromotionsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listOfferingPromotions(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.ListOfferingPromotionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListOfferingPromotionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListOfferingPromotions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListOfferingPromotionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.ListOfferingPromotionsError,
      },
      options,
    );
  }

  /**
   * List Offering Transactions
   *
   * @remarks
   * Returns a list of all historical purchases, renewals, and system renewal transactions for an
   * AWS account. The list is paginated and ordered by a descending timestamp (most recent
   * transactions are first). The API returns a NotEligible error if the user is not permitted to
   * invoke the operation. If you must be able to invoke this operation, contact
   * aws-devicefarm-support@amazon.com.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.ListOfferingTransactionsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listOfferingTransactions(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.ListOfferingTransactionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListOfferingTransactionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListOfferingTransactions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListOfferingTransactionsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.ListOfferingTransactionsError,
      },
      options,
    );
  }

  /**
   * List Offerings
   *
   * @remarks
   * Returns a list of products or offerings that the user can manage through the API. Each offering
   * record indicates the recurring price per unit and the frequency for that offering. The API
   * returns a NotEligible error if the user is not permitted to invoke the operation. If you must
   * be able to invoke this operation, contact aws-devicefarm-support@amazon.com.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.ListOfferingsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listOfferings(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.ListOfferingsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListOfferingsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListOfferings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListOfferingsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.ListOfferingsError,
      },
      options,
    );
  }

  /**
   * List Projects
   *
   * @remarks
   * Gets information about projects.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.ListProjectsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listProjects(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.ListProjectsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListProjectsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListProjects"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListProjectsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.ListProjectsError,
      },
      options,
    );
  }

  /**
   * List Remote Access Sessions
   *
   * @remarks
   * Returns a list of all currently running remote access sessions.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.ListRemoteAccessSessionsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listRemoteAccessSessions(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.ListRemoteAccessSessionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListRemoteAccessSessionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListRemoteAccessSessions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListRemoteAccessSessionsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.ListRemoteAccessSessionsError,
      },
      options,
    );
  }

  /**
   * List Runs
   *
   * @remarks
   * Gets information about runs, given an AWS Device Farm project ARN.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.ListRunsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listRuns(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.ListRunsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListRunsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListRuns"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListRunsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.ListRunsError,
      },
      options,
    );
  }

  /**
   * List Samples
   *
   * @remarks
   * Gets information about samples, given an AWS Device Farm job ARN. Device Farm does not support
   * performance data samples during test executions.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.ListSamplesError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listSamples(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.ListSamplesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListSamplesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListSamples"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListSamplesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.ListSamplesError,
      },
      options,
    );
  }

  /**
   * List Suites
   *
   * @remarks
   * Gets information about test suites for a given job.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.ListSuitesError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listSuites(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.ListSuitesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListSuitesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListSuites"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListSuitesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.ListSuitesError,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * List the tags for an AWS Device Farm resource.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.ListTagsForResourceError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listTagsForResource(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.ListTagsForResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListTagsForResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTagsForResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListTagsForResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.ListTagsForResourceError,
      },
      options,
    );
  }

  /**
   * List Test Grid Projects
   *
   * @remarks
   * Gets a list of all Selenium testing projects in your account.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridProjectsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listTestGridProjects(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridProjectsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridProjectsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTestGridProjects"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListTestGridProjectsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridProjectsError,
      },
      options,
    );
  }

  /**
   * List Test Grid Session Actions
   *
   * @remarks
   * Returns a list of the actions taken in a TestGridSession.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridSessionActionsError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listTestGridSessionActions(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridSessionActionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridSessionActionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTestGridSessionActions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListTestGridSessionActionsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridSessionActionsError,
      },
      options,
    );
  }

  /**
   * List Test Grid Session Artifacts
   *
   * @remarks
   * Retrieves a list of artifacts created during the session.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridSessionArtifactsError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listTestGridSessionArtifacts(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridSessionArtifactsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridSessionArtifactsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTestGridSessionArtifacts"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListTestGridSessionArtifactsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridSessionArtifactsError,
      },
      options,
    );
  }

  /**
   * List Test Grid Sessions
   *
   * @remarks
   * Retrieves a list of sessions for a TestGridProject.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridSessionsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listTestGridSessions(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridSessionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridSessionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTestGridSessions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListTestGridSessionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.ListTestGridSessionsError,
      },
      options,
    );
  }

  /**
   * List Tests
   *
   * @remarks
   * Gets information about tests in a given test suite.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.ListTestsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listTests(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.ListTestsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListTestsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTests"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListTestsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.ListTestsError,
      },
      options,
    );
  }

  /**
   * List Unique Problems
   *
   * @remarks
   * Gets information about unique problems, such as exceptions or crashes. Unique problems are
   * defined as a single instance of an error across a run, job, or suite. For example, if a call in
   * your application consistently raises an exception (OutOfBoundsException in
   * MyActivity.java:386), ListUniqueProblems returns a single entry instead of many individual
   * entries for that exception.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.ListUniqueProblemsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listUniqueProblems(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.ListUniqueProblemsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListUniqueProblemsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListUniqueProblems"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListUniqueProblemsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.ListUniqueProblemsError,
      },
      options,
    );
  }

  /**
   * List Uploads
   *
   * @remarks
   * Gets information about uploads, given an AWS Device Farm project ARN.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.ListUploadsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listUploads(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.ListUploadsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListUploadsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListUploads"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListUploadsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.ListUploadsError,
      },
      options,
    );
  }

  /**
   * List VPCEConfigurations
   *
   * @remarks
   * Returns information about all Amazon Virtual Private Cloud (VPC) endpoint configurations in the
   * AWS account.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.ListVpceConfigurationsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listVpceConfigurations(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.ListVpceConfigurationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ListVpceConfigurationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListVPCEConfigurations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListVpceConfigurationsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.ListVpceConfigurationsError,
      },
      options,
    );
  }

  /**
   * Purchase Offering
   *
   * @remarks
   * Immediately purchases offerings for an AWS account. Offerings renew with the latest total
   * purchased quantity for an offering, unless the renewal was overridden. The API returns a
   * NotEligible error if the user is not permitted to invoke the operation. If you must be able to
   * invoke this operation, contact aws-devicefarm-support@amazon.com.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.PurchaseOfferingError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  purchaseOffering(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.PurchaseOfferingRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.PurchaseOfferingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PurchaseOffering"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPurchaseOfferingSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.PurchaseOfferingError,
      },
      options,
    );
  }

  /**
   * Renew Offering
   *
   * @remarks
   * Explicitly sets the quantity of devices to renew for an offering, starting from the
   * effectiveDate of the next period. The API returns a NotEligible error if the user is not
   * permitted to invoke the operation. If you must be able to invoke this operation, contact
   * aws-devicefarm-support@amazon.com.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.RenewOfferingError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  renewOffering(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.RenewOfferingRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.RenewOfferingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#RenewOffering"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetRenewOfferingSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.RenewOfferingError,
      },
      options,
    );
  }

  /**
   * Schedule Run
   *
   * @remarks
   * Schedules a run.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.ScheduleRunError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  scheduleRun(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.ScheduleRunRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.ScheduleRunError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ScheduleRun"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetScheduleRunSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.ScheduleRunError,
      },
      options,
    );
  }

  /**
   * Stop Job
   *
   * @remarks
   * Initiates a stop request for the current job. AWS Device Farm immediately stops the job on the
   * device where tests have not started. You are not billed for this device. On the device where
   * tests have started, setup suite and teardown suite tests run to completion on the device. You
   * are billed for setup, teardown, and any tests that were in progress or already completed.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.StopJobError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  stopJob(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.StopJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.StopJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StopJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStopJobSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.StopJobError,
      },
      options,
    );
  }

  /**
   * Stop Remote Access Session
   *
   * @remarks
   * Ends a specified remote access session.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.StopRemoteAccessSessionError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  stopRemoteAccessSession(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.StopRemoteAccessSessionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.StopRemoteAccessSessionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StopRemoteAccessSession"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStopRemoteAccessSessionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.StopRemoteAccessSessionError,
      },
      options,
    );
  }

  /**
   * Stop Run
   *
   * @remarks
   * Initiates a stop request for the current test run. AWS Device Farm immediately stops the run on
   * devices where tests have not started. You are not billed for these devices. On devices where
   * tests have started executing, setup suite and teardown suite tests run to completion on those
   * devices. You are billed for setup, teardown, and any tests that were in progress or already
   * completed.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.StopRunError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  stopRun(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.StopRunRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.StopRunError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StopRun"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStopRunSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.StopRunError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Associates the specified tags to a resource with the specified resourceArn. If existing tags on
   * a resource are not specified in the request parameters, they are not changed. When a resource
   * is deleted, the tags associated with that resource are also deleted.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.TagResourceError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  tagResource(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.TagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.TagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#TagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.TagResourceError,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Deletes the specified tags from a resource.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.UntagResourceError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  untagResource(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.UntagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.UntagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UntagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUntagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.UntagResourceError,
      },
      options,
    );
  }

  /**
   * Update Device Instance
   *
   * @remarks
   * Updates information about a private device instance.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.UpdateDeviceInstanceError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateDeviceInstance(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.UpdateDeviceInstanceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.UpdateDeviceInstanceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateDeviceInstance"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateDeviceInstanceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.UpdateDeviceInstanceError,
      },
      options,
    );
  }

  /**
   * Update Device Pool
   *
   * @remarks
   * Modifies the name, description, and rules in a device pool given the attributes and the pool
   * ARN. Rule updates are all-or-nothing, meaning they can only be updated as a whole (or not at
   * all).
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.UpdateDevicePoolError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateDevicePool(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.UpdateDevicePoolRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.UpdateDevicePoolError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateDevicePool"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateDevicePoolSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.UpdateDevicePoolError,
      },
      options,
    );
  }

  /**
   * Update Instance Profile
   *
   * @remarks
   * Updates information about an existing private device instance profile.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.UpdateInstanceProfileError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateInstanceProfile(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.UpdateInstanceProfileRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.UpdateInstanceProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateInstanceProfile"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateInstanceProfileSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.UpdateInstanceProfileError,
      },
      options,
    );
  }

  /**
   * Update Network Profile
   *
   * @remarks
   * Updates the network profile.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.UpdateNetworkProfileError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateNetworkProfile(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.UpdateNetworkProfileRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.UpdateNetworkProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateNetworkProfile"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateNetworkProfileSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.UpdateNetworkProfileError,
      },
      options,
    );
  }

  /**
   * Update Project
   *
   * @remarks
   * Modifies the specified project name, given the project ARN and a new name.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.UpdateProjectError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateProject(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.UpdateProjectRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.UpdateProjectError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateProject"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateProjectSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.UpdateProjectError,
      },
      options,
    );
  }

  /**
   * Update Test Grid Project
   *
   * @remarks
   * Change details of a project.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.UpdateTestGridProjectError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateTestGridProject(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.UpdateTestGridProjectRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.UpdateTestGridProjectError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateTestGridProject"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateTestGridProjectSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.UpdateTestGridProjectError,
      },
      options,
    );
  }

  /**
   * Update Upload
   *
   * @remarks
   * Updates an uploaded test spec.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.UpdateUploadError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateUpload(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.UpdateUploadRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.UpdateUploadError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateUpload"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateUploadSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.UpdateUploadError,
      },
      options,
    );
  }

  /**
   * Update VPCEConfiguration
   *
   * @remarks
   * Updates information about an Amazon Virtual Private Cloud (VPC) endpoint configuration.
   *
   * @returns Success
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiClient.UpdateVpceConfigurationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AwsDeviceFarmAwsDeviceFarmApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateVpceConfiguration(
    request: AwsDeviceFarmAwsDeviceFarmApiClient.UpdateVpceConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDeviceFarmAwsDeviceFarmApiClient.UpdateVpceConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateVPCEConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateVpceConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDeviceFarmAwsDeviceFarmApiClient.UpdateVpceConfigurationError,
      },
      options,
    );
  }
}

export namespace AwsDeviceFarmAwsDeviceFarmApiClient {
  export type CreateDevicePoolRequestParams = {
    xAmzTarget: XAmzTarget;
  };

  export class CreateDevicePoolError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateDevicePoolError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreateInstanceProfileRequestParams = {
    xAmzTarget: XAmzTargetCreateInstanceProfile;
  };

  export class CreateInstanceProfileError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateInstanceProfileError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreateNetworkProfileRequestParams = {
    xAmzTarget: XAmzTargetCreateNetworkProfile;
  };

  export class CreateNetworkProfileError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateNetworkProfileError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreateProjectRequestParams = {
    xAmzTarget: XAmzTargetCreateProject;
  };

  export class CreateProjectError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateProjectError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreateRemoteAccessSessionRequestParams = {
    xAmzTarget: XAmzTargetCreateRemoteAccessSession;
  };

  export class CreateRemoteAccessSessionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateRemoteAccessSessionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreateTestGridProjectRequestParams = {
    xAmzTarget: XAmzTargetCreateTestGridProject;
  };

  export class CreateTestGridProjectError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateTestGridProjectError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateTestGridUrlRequestParams = {
    xAmzTarget: XAmzTargetCreateTestGridUrl;
  };

  export class CreateTestGridUrlError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateTestGridUrlError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateUploadRequestParams = {
    xAmzTarget: XAmzTargetCreateUpload;
  };

  export class CreateUploadError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateUploadError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreateVpceConfigurationRequestParams = {
    xAmzTarget: XAmzTargetCreateVpceConfiguration;
  };

  export class CreateVpceConfigurationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateVpceConfigurationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteDevicePoolRequestParams = {
    xAmzTarget: XAmzTargetDeleteDevicePool;
  };

  export class DeleteDevicePoolError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDevicePoolError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteInstanceProfileRequestParams = {
    xAmzTarget: XAmzTargetDeleteInstanceProfile;
  };

  export class DeleteInstanceProfileError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteInstanceProfileError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteNetworkProfileRequestParams = {
    xAmzTarget: XAmzTargetDeleteNetworkProfile;
  };

  export class DeleteNetworkProfileError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteNetworkProfileError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteProjectRequestParams = {
    xAmzTarget: XAmzTargetDeleteProject;
  };

  export class DeleteProjectError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteProjectError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteRemoteAccessSessionRequestParams = {
    xAmzTarget: XAmzTargetDeleteRemoteAccessSession;
  };

  export class DeleteRemoteAccessSessionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRemoteAccessSessionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteRunRequestParams = {
    xAmzTarget: XAmzTargetDeleteRun;
  };

  export class DeleteRunError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRunError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteTestGridProjectRequestParams = {
    xAmzTarget: XAmzTargetDeleteTestGridProject;
  };

  export class DeleteTestGridProjectError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteTestGridProjectError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteUploadRequestParams = {
    xAmzTarget: XAmzTargetDeleteUpload;
  };

  export class DeleteUploadError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteUploadError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteVpceConfigurationRequestParams = {
    xAmzTarget: XAmzTargetDeleteVpceConfiguration;
  };

  export class DeleteVpceConfigurationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteVpceConfigurationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetAccountSettingsRequest = {
    xAmzTarget: XAmzTargetGetAccountSettings;
  };

  export class GetAccountSettingsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetAccountSettingsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetDeviceRequestParams = {
    xAmzTarget: XAmzTargetGetDevice;
  };

  export class GetDeviceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetDeviceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetDeviceInstanceRequestParams = {
    xAmzTarget: XAmzTargetGetDeviceInstance;
  };

  export class GetDeviceInstanceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetDeviceInstanceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetDevicePoolRequestParams = {
    xAmzTarget: XAmzTargetGetDevicePool;
  };

  export class GetDevicePoolError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetDevicePoolError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetDevicePoolCompatibilityRequestParams = {
    xAmzTarget: XAmzTargetGetDevicePoolCompatibility;
  };

  export class GetDevicePoolCompatibilityError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetDevicePoolCompatibilityError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetInstanceProfileRequestParams = {
    xAmzTarget: XAmzTargetGetInstanceProfile;
  };

  export class GetInstanceProfileError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetInstanceProfileError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetJobRequestParams = {
    xAmzTarget: XAmzTargetGetJob;
  };

  export class GetJobError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetJobError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetNetworkProfileRequestParams = {
    xAmzTarget: XAmzTargetGetNetworkProfile;
  };

  export class GetNetworkProfileError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetNetworkProfileError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetOfferingStatusRequestParams = {
    xAmzTarget: XAmzTargetGetOfferingStatus;
  };

  export class GetOfferingStatusError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetOfferingStatusError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetProjectRequestParams = {
    xAmzTarget: XAmzTargetGetProject;
  };

  export class GetProjectError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetProjectError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetRemoteAccessSessionRequestParams = {
    xAmzTarget: XAmzTargetGetRemoteAccessSession;
  };

  export class GetRemoteAccessSessionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetRemoteAccessSessionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetRunRequestParams = {
    xAmzTarget: XAmzTargetGetRun;
  };

  export class GetRunError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetRunError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetSuiteRequestParams = {
    xAmzTarget: XAmzTargetGetSuite;
  };

  export class GetSuiteError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetSuiteError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetTestRequestParams = {
    xAmzTarget: XAmzTargetGetTest;
  };

  export class GetTestError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetTestError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetTestGridProjectRequestParams = {
    xAmzTarget: XAmzTargetGetTestGridProject;
  };

  export class GetTestGridProjectError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetTestGridProjectError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetTestGridSessionRequestParams = {
    xAmzTarget: XAmzTargetGetTestGridSession;
  };

  export class GetTestGridSessionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetTestGridSessionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetUploadRequestParams = {
    xAmzTarget: XAmzTargetGetUpload;
  };

  export class GetUploadError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetUploadError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetVpceConfigurationRequestParams = {
    xAmzTarget: XAmzTargetGetVpceConfiguration;
  };

  export class GetVpceConfigurationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetVpceConfigurationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type InstallToRemoteAccessSessionRequestParams = {
    xAmzTarget: XAmzTargetInstallToRemoteAccessSession;
  };

  export class InstallToRemoteAccessSessionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<InstallToRemoteAccessSessionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListArtifactsRequestParams = {
    xAmzTarget: XAmzTargetListArtifacts;
  };

  export class ListArtifactsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListArtifactsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListDeviceInstancesRequestParams = {
    xAmzTarget: XAmzTargetListDeviceInstances;
  };

  export class ListDeviceInstancesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListDeviceInstancesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListDevicePoolsRequestParams = {
    xAmzTarget: XAmzTargetListDevicePools;
  };

  export class ListDevicePoolsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListDevicePoolsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListDevicesRequestParams = {
    xAmzTarget: XAmzTargetListDevices;
  };

  export class ListDevicesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListDevicesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListInstanceProfilesRequestParams = {
    xAmzTarget: XAmzTargetListInstanceProfiles;
  };

  export class ListInstanceProfilesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListInstanceProfilesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListJobsRequestParams = {
    xAmzTarget: XAmzTargetListJobs;
  };

  export class ListJobsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListJobsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListNetworkProfilesRequestParams = {
    xAmzTarget: XAmzTargetListNetworkProfiles;
  };

  export class ListNetworkProfilesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListNetworkProfilesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListOfferingPromotionsRequestParams = {
    xAmzTarget: XAmzTargetListOfferingPromotions;
  };

  export class ListOfferingPromotionsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListOfferingPromotionsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListOfferingTransactionsRequestParams = {
    xAmzTarget: XAmzTargetListOfferingTransactions;
  };

  export class ListOfferingTransactionsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListOfferingTransactionsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListOfferingsRequestParams = {
    xAmzTarget: XAmzTargetListOfferings;
  };

  export class ListOfferingsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListOfferingsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListProjectsRequestParams = {
    xAmzTarget: XAmzTargetListProjects;
  };

  export class ListProjectsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListProjectsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListRemoteAccessSessionsRequestParams = {
    xAmzTarget: XAmzTargetListRemoteAccessSessions;
  };

  export class ListRemoteAccessSessionsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListRemoteAccessSessionsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListRunsRequestParams = {
    xAmzTarget: XAmzTargetListRuns;
  };

  export class ListRunsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListRunsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListSamplesRequestParams = {
    xAmzTarget: XAmzTargetListSamples;
  };

  export class ListSamplesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListSamplesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListSuitesRequestParams = {
    xAmzTarget: XAmzTargetListSuites;
  };

  export class ListSuitesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListSuitesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListTagsForResourceRequestParams = {
    xAmzTarget: XAmzTargetListTagsForResource;
  };

  export class ListTagsForResourceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListTestGridProjectsRequestParams = {
    xAmzTarget: XAmzTargetListTestGridProjects;
  };

  export class ListTestGridProjectsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListTestGridProjectsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListTestGridSessionActionsRequestParams = {
    xAmzTarget: XAmzTargetListTestGridSessionActions;
  };

  export class ListTestGridSessionActionsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListTestGridSessionActionsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListTestGridSessionArtifactsRequestParams = {
    xAmzTarget: XAmzTargetListTestGridSessionArtifacts;
  };

  export class ListTestGridSessionArtifactsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListTestGridSessionArtifactsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListTestGridSessionsRequestParams = {
    xAmzTarget: XAmzTargetListTestGridSessions;
  };

  export class ListTestGridSessionsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListTestGridSessionsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListTestsRequestParams = {
    xAmzTarget: XAmzTargetListTests;
  };

  export class ListTestsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListTestsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListUniqueProblemsRequestParams = {
    xAmzTarget: XAmzTargetListUniqueProblems;
  };

  export class ListUniqueProblemsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListUniqueProblemsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListUploadsRequestParams = {
    xAmzTarget: XAmzTargetListUploads;
  };

  export class ListUploadsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListUploadsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListVpceConfigurationsRequestParams = {
    xAmzTarget: XAmzTargetListVpceConfigurations;
  };

  export class ListVpceConfigurationsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListVpceConfigurationsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PurchaseOfferingRequestParams = {
    xAmzTarget: XAmzTargetPurchaseOffering;
  };

  export class PurchaseOfferingError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PurchaseOfferingError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type RenewOfferingRequestParams = {
    xAmzTarget: XAmzTargetRenewOffering;
  };

  export class RenewOfferingError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RenewOfferingError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ScheduleRunRequestParams = {
    xAmzTarget: XAmzTargetScheduleRun;
  };

  export class ScheduleRunError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ScheduleRunError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StopJobRequestParams = {
    xAmzTarget: XAmzTargetStopJob;
  };

  export class StopJobError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StopJobError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StopRemoteAccessSessionRequestParams = {
    xAmzTarget: XAmzTargetStopRemoteAccessSession;
  };

  export class StopRemoteAccessSessionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StopRemoteAccessSessionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StopRunRequestParams = {
    xAmzTarget: XAmzTargetStopRun;
  };

  export class StopRunError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StopRunError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type TagResourceRequestParams = {
    xAmzTarget: XAmzTargetTagResource;
  };

  export class TagResourceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<TagResourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UntagResourceRequestParams = {
    xAmzTarget: XAmzTargetUntagResource;
  };

  export class UntagResourceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UntagResourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateDeviceInstanceRequestParams = {
    xAmzTarget: XAmzTargetUpdateDeviceInstance;
  };

  export class UpdateDeviceInstanceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDeviceInstanceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateDevicePoolRequestParams = {
    xAmzTarget: XAmzTargetUpdateDevicePool;
  };

  export class UpdateDevicePoolError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDevicePoolError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateInstanceProfileRequestParams = {
    xAmzTarget: XAmzTargetUpdateInstanceProfile;
  };

  export class UpdateInstanceProfileError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateInstanceProfileError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateNetworkProfileRequestParams = {
    xAmzTarget: XAmzTargetUpdateNetworkProfile;
  };

  export class UpdateNetworkProfileError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateNetworkProfileError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateProjectRequestParams = {
    xAmzTarget: XAmzTargetUpdateProject;
  };

  export class UpdateProjectError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateProjectError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateTestGridProjectRequestParams = {
    xAmzTarget: XAmzTargetUpdateTestGridProject;
  };

  export class UpdateTestGridProjectError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateTestGridProjectError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateUploadRequestParams = {
    xAmzTarget: XAmzTargetUpdateUpload;
  };

  export class UpdateUploadError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateUploadError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateVpceConfigurationRequestParams = {
    xAmzTarget: XAmzTargetUpdateVpceConfiguration;
  };

  export class UpdateVpceConfigurationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateVpceConfigurationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
