import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VpcConfig = {
  /** An array of one or more security groups IDs in your Amazon VPC. */
  securityGroupIds: string[];
  /** An array of one or more subnet IDs in your Amazon VPC. */
  subnetIds: string[];
  /** The ID of the Amazon VPC. */
  vpcId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcConfigSchema: Schema<VpcConfig> = s.object<VpcConfig>(
  {
    securityGroupIds: s.array(s.string()),
    subnetIds: s.array(s.string()),
    vpcId: s.string(),
  },
  { additionalProperties: s.json() },
);
