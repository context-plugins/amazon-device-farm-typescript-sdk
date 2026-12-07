import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  billingMethodRemoteAccessSessionSchema,
  type BillingMethodRemoteAccessSession,
} from "./billing-method-remote-access-session.js";
import { deviceMinutesSchema, type DeviceMinutes } from "./device-minutes.js";
import { deviceProxySchema, type DeviceProxy } from "./device-proxy.js";
import { deviceSchema, type Device } from "./device.js";
import { interactionModeSchema, type InteractionMode } from "./interaction-mode.js";
import { remoteAccessEndpointsSchema, type RemoteAccessEndpoints } from "./remote-access-endpoints.js";
import { resultSchema, type Result } from "./result.js";
import { statusSchema, type Status } from "./status.js";
import { vpcConfigSchema, type VpcConfig } from "./vpc-config.js";

export type RemoteAccessSession = {
  /** The Amazon Resource Name (ARN) of the remote access session. */
  arn?: string;
  /** The name of the remote access session. */
  name?: string;
  /** The date and time the remote access session was created. */
  created?: Date;
  /**
   * The status of the remote access session. Can be any of the following: PENDING.
   * PENDING_CONCURRENCY. PENDING_DEVICE. PROCESSING. SCHEDULING. PREPARING. RUNNING. COMPLETED.
   * STOPPING.
   */
  status?: Status;
  /**
   * The result of the remote access session. Can be any of the following: PENDING. PASSED. WARNED.
   * FAILED. SKIPPED. ERRORED. STOPPED.
   */
  result?: Result;
  /** A message about the remote access session. */
  message?: string;
  /** The date and time the remote access session was started. */
  started?: Date;
  /** The date and time the remote access session was stopped. */
  stopped?: Date;
  device?: Device;
  /** The ARN of the instance. */
  instanceArn?: string;
  /**
   * The billing method of the remote access session. Possible values include METERED or UNMETERED.
   * For more information about metered devices, see AWS Device Farm terminology.
   */
  billingMethod?: BillingMethodRemoteAccessSession;
  deviceMinutes?: DeviceMinutes;
  /**
   * The endpoint for the remote access session. This field is deprecated, and is replaced by the
   * new endpoints.interactiveEndpoint field.
   */
  endpoint?: string;
  /**
   * Unique device identifier for the remote device. Only returned if remote debugging is enabled
   * for the remote access session. Remote debugging is no longer supported.
   */
  deviceUdid?: string;
  /**
   * The interaction mode of the remote access session. Changing the interactive mode of remote
   * access sessions is no longer available.
   */
  interactionMode?: InteractionMode;
  /**
   * When set to true, for private devices, Device Farm does not sign your app again. For public
   * devices, Device Farm always signs your apps again. For more information about how Device Farm
   * re-signs your apps, see Do you modify my app? in the AWS Device Farm FAQs.
   */
  skipAppResign?: boolean;
  vpcConfig?: VpcConfig;
  deviceProxy?: DeviceProxy;
  /** The ARN for the app to be installed onto your device. */
  appUpload?: string;
  endpoints?: RemoteAccessEndpoints;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const remoteAccessSessionSchema: Schema<RemoteAccessSession> = s.object<RemoteAccessSession>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    created: s.optional(s.dateTime()),
    status: s.optional(s.lazy(() => statusSchema)),
    result: s.optional(s.lazy(() => resultSchema)),
    message: s.optional(s.string()),
    started: s.optional(s.dateTime()),
    stopped: s.optional(s.dateTime()),
    device: s.optional(s.lazy(() => deviceSchema)),
    instanceArn: s.optional(s.string()),
    billingMethod: s.optional(s.lazy(() => billingMethodRemoteAccessSessionSchema)),
    deviceMinutes: s.optional(s.lazy(() => deviceMinutesSchema)),
    endpoint: s.optional(s.string()),
    deviceUdid: s.optional(s.string()),
    interactionMode: s.optional(s.lazy(() => interactionModeSchema)),
    skipAppResign: s.optional(s.boolean()),
    vpcConfig: s.optional(s.lazy(() => vpcConfigSchema)),
    deviceProxy: s.optional(s.lazy(() => deviceProxySchema)),
    appUpload: s.optional(s.string()),
    endpoints: s.optional(s.lazy(() => remoteAccessEndpointsSchema)),
  },
  { additionalProperties: s.json() },
);
