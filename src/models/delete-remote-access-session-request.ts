import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteRemoteAccessSessionRequest = {
  /** The Amazon Resource Name (ARN) of the session for which you want to delete remote access. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteRemoteAccessSessionRequestSchema: Schema<DeleteRemoteAccessSessionRequest> =
  s.object<DeleteRemoteAccessSessionRequest>(
    {
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
