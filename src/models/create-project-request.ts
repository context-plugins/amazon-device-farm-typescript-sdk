import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { environmentVariableSchema, type EnvironmentVariable } from "./environment-variable.js";
import { vpcConfigSchema, type VpcConfig } from "./vpc-config.js";

export type CreateProjectRequest = {
  /** The project's name. */
  name: string;
  /**
   * Sets the execution timeout value (in minutes) for a project. All test runs in this project use
   * the specified execution timeout value unless overridden when scheduling a run.
   */
  defaultJobTimeoutMinutes?: number;
  vpcConfig?: VpcConfig;
  /**
   * A set of environment variables which are used by default for all runs in the project. These
   * environment variables are applied to the test run during the execution of a test spec file. For
   * more information about using test spec files, please see Custom test environments in AWS Device
   * Farm.
   */
  environmentVariables?: EnvironmentVariable[];
  /** An IAM role to be assumed by the test host for all runs in the project. */
  executionRoleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createProjectRequestSchema: Schema<CreateProjectRequest> = s.object<CreateProjectRequest>(
  {
    name: s.string(),
    defaultJobTimeoutMinutes: s.optional(s.int()),
    vpcConfig: s.optional(s.lazy(() => vpcConfigSchema)),
    environmentVariables: s.optional(s.array(s.lazy(() => environmentVariableSchema))),
    executionRoleArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
