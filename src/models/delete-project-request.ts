import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteProjectRequest = {
  /** Represents the Amazon Resource Name (ARN) of the Device Farm project to delete. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteProjectRequestSchema: Schema<DeleteProjectRequest> = s.object<DeleteProjectRequest>(
  {
    arn: s.string(),
  },
  { additionalProperties: s.json() },
);
