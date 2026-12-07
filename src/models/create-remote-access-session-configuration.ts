import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { billingMethodSchema, type BillingMethod } from "./billing-method.js";
import { deviceProxySchema, type DeviceProxy } from "./device-proxy.js";

export type CreateRemoteAccessSessionConfiguration = {
  /** A list of upload ARNs for app packages to be installed onto your device. (Maximum 3) */
  auxiliaryApps?: string[];
  /** The billing method for the remote access session. */
  billingMethod?: BillingMethod;
  /** An array of ARNs included in the VPC endpoint configuration. */
  vpceConfigurationArns?: string[];
  deviceProxy?: DeviceProxy;
  /**
   * The name-value string pairs that specify additional settings for the remote access session.
   * appium:version: The major version of the Appium server to use for the session (for example, 2
   * or 3). The service might reject the selected version if it is not available for the selected
   * device.
   */
  parameters?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRemoteAccessSessionConfigurationSchema: Schema<CreateRemoteAccessSessionConfiguration> =
  s.object<CreateRemoteAccessSessionConfiguration>(
    {
      auxiliaryApps: s.optional(s.array(s.string())),
      billingMethod: s.optional(s.lazy(() => billingMethodSchema)),
      vpceConfigurationArns: s.optional(s.array(s.string())),
      deviceProxy: s.optional(s.lazy(() => deviceProxySchema)),
      parameters: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
