import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { testGridVpcConfigSchema, type TestGridVpcConfig } from "./test-grid-vpc-config.js";

export type UpdateTestGridProjectRequest = {
  /** ARN of the project to update. */
  projectArn: string;
  /** Human-readable name for the project. */
  name?: string;
  /** Human-readable description for the project. */
  description?: string;
  vpcConfig?: TestGridVpcConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateTestGridProjectRequestSchema: Schema<UpdateTestGridProjectRequest> =
  s.object<UpdateTestGridProjectRequest>(
    {
      projectArn: s.string(),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      vpcConfig: s.optional(s.lazy(() => testGridVpcConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
