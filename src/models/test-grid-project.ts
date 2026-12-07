import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { testGridVpcConfigSchema, type TestGridVpcConfig } from "./test-grid-vpc-config.js";

export type TestGridProject = {
  /** The ARN for the project. */
  arn?: string;
  /** A human-readable name for the project. */
  name?: string;
  /** A human-readable description for the project. */
  description?: string;
  vpcConfig?: TestGridVpcConfig;
  /** When the project was created. */
  created?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const testGridProjectSchema: Schema<TestGridProject> = s.object<TestGridProject>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    vpcConfig: s.optional(s.lazy(() => testGridVpcConfigSchema)),
    created: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
