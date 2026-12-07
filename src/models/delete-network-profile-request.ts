import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteNetworkProfileRequest = {
  /** The ARN of the network profile to delete. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteNetworkProfileRequestSchema: Schema<DeleteNetworkProfileRequest> =
  s.object<DeleteNetworkProfileRequest>(
    {
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
