import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TestGridVpcConfig = {
  /** A list of VPC security group IDs in your Amazon VPC. */
  securityGroupIds: string[];
  /** A list of VPC subnet IDs in your Amazon VPC. */
  subnetIds: string[];
  /** The ID of the Amazon VPC. */
  vpcId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const testGridVpcConfigSchema: Schema<TestGridVpcConfig> = s.object<TestGridVpcConfig>(
  {
    securityGroupIds: s.array(s.string()),
    subnetIds: s.array(s.string()),
    vpcId: s.string(),
  },
  { additionalProperties: s.json() },
);
