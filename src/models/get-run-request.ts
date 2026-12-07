import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetRunRequest = {
  /** The run's ARN. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRunRequestSchema: Schema<GetRunRequest> = s.object<GetRunRequest>(
  {
    arn: s.string(),
  },
  { additionalProperties: s.json() },
);
