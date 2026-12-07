import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetJobRequest = {
  /** The job's ARN. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getJobRequestSchema: Schema<GetJobRequest> = s.object<GetJobRequest>(
  {
    arn: s.string(),
  },
  { additionalProperties: s.json() },
);
