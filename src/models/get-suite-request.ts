import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetSuiteRequest = {
  /** The suite's ARN. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSuiteRequestSchema: Schema<GetSuiteRequest> = s.object<GetSuiteRequest>(
  {
    arn: s.string(),
  },
  { additionalProperties: s.json() },
);
