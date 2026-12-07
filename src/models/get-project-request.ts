import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetProjectRequest = {
  /** The project's ARN. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getProjectRequestSchema: Schema<GetProjectRequest> = s.object<GetProjectRequest>(
  {
    arn: s.string(),
  },
  { additionalProperties: s.json() },
);
