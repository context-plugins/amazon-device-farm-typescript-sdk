import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnvironmentVariable = {
  /** The name of the environment variable. */
  name: string;
  /** The value of the environment variable. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const environmentVariableSchema: Schema<EnvironmentVariable> = s.object<EnvironmentVariable>(
  {
    name: s.string(),
    value: s.string(),
  },
  { additionalProperties: s.json() },
);
