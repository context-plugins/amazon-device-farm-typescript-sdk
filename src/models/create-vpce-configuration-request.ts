import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateVpceConfigurationRequest = {
  /**
   * The friendly name you give to your VPC endpoint configuration, to manage your configurations
   * more easily.
   */
  vpceConfigurationName: string;
  /**
   * The name of the VPC endpoint service running in your AWS account that you want Device Farm to
   * test.
   */
  vpceServiceName: string;
  /** The DNS name of the service running in your VPC that you want Device Farm to test. */
  serviceDnsName: string;
  /** An optional description that provides details about your VPC endpoint configuration. */
  vpceConfigurationDescription?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createVpceConfigurationRequestSchema: Schema<CreateVpceConfigurationRequest> =
  s.object<CreateVpceConfigurationRequest>(
    {
      vpceConfigurationName: s.string(),
      vpceServiceName: s.string(),
      serviceDnsName: s.string(),
      vpceConfigurationDescription: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
