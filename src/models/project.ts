import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { environmentVariableSchema, type EnvironmentVariable } from "./environment-variable.js";
import { vpcConfigSchema, type VpcConfig } from "./vpc-config.js";

export type Project = {
  /** The project's ARN. */
  arn?: string;
  /** The project's name. */
  name?: string;
  /**
   * The default number of minutes (at the project level) a test run executes before it times out.
   * The default value is 150 minutes.
   */
  defaultJobTimeoutMinutes?: number;
  /** When the project was created. */
  created?: Date;
  vpcConfig?: VpcConfig;
  /** Environment variables associated with the project. */
  environmentVariables?: EnvironmentVariable[];
  /** The IAM execution role associated with the project. */
  executionRoleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const projectSchema: Schema<Project> = s.object<Project>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    defaultJobTimeoutMinutes: s.optional(s.int()),
    created: s.optional(s.dateTime()),
    vpcConfig: s.optional(s.lazy(() => vpcConfigSchema)),
    environmentVariables: s.optional(s.array(s.lazy(() => environmentVariableSchema))),
    executionRoleArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
