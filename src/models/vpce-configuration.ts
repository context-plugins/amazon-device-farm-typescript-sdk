import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VpceConfiguration = {
  /** The Amazon Resource Name (ARN) of the VPC endpoint configuration. */
  arn?: string;
  /**
   * The friendly name you give to your VPC endpoint configuration to manage your configurations
   * more easily.
   */
  vpceConfigurationName?: string;
  /**
   * The name of the VPC endpoint service running in your AWS account that you want Device Farm to
   * test.
   */
  vpceServiceName?: string;
  /** The DNS name that maps to the private IP address of the service you want to access. */
  serviceDnsName?: string;
  /** An optional description that provides details about your VPC endpoint configuration. */
  vpceConfigurationDescription?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpceConfigurationSchema: Schema<VpceConfiguration> = s.object<VpceConfiguration>(
  {
    arn: s.optional(s.string()),
    vpceConfigurationName: s.optional(s.string()),
    vpceServiceName: s.optional(s.string()),
    serviceDnsName: s.optional(s.string()),
    vpceConfigurationDescription: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
