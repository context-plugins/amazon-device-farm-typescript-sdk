import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteUploadRequest = {
  /** Represents the Amazon Resource Name (ARN) of the Device Farm upload to delete. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteUploadRequestSchema: Schema<DeleteUploadRequest> = s.object<DeleteUploadRequest>(
  {
    arn: s.string(),
  },
  { additionalProperties: s.json() },
);
