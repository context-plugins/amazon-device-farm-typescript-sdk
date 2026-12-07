import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { testGridVpcConfigSchema, type TestGridVpcConfig } from "./test-grid-vpc-config.js";

export type CreateTestGridProjectRequest = {
  /** Human-readable name of the Selenium testing project. */
  name: string;
  /** Human-readable description of the project. */
  description?: string;
  vpcConfig?: TestGridVpcConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTestGridProjectRequestSchema: Schema<CreateTestGridProjectRequest> =
  s.object<CreateTestGridProjectRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      vpcConfig: s.optional(s.lazy(() => testGridVpcConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
