import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateVpceConfigurationRequest = {
  /** The Amazon Resource Name (ARN) of the VPC endpoint configuration you want to update. */
  arn: string;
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
  /**
   * The DNS (domain) name used to connect to your private service in your VPC. The DNS name must
   * not already be in use on the internet.
   */
  serviceDnsName?: string;
  /** An optional description that provides details about your VPC endpoint configuration. */
  vpceConfigurationDescription?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateVpceConfigurationRequestSchema: Schema<UpdateVpceConfigurationRequest> =
  s.object<UpdateVpceConfigurationRequest>(
    {
      arn: s.string(),
      vpceConfigurationName: s.optional(s.string()),
      vpceServiceName: s.optional(s.string()),
      serviceDnsName: s.optional(s.string()),
      vpceConfigurationDescription: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
