import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StopRemoteAccessSessionRequest = {
  /** The Amazon Resource Name (ARN) of the remote access session to stop. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopRemoteAccessSessionRequestSchema: Schema<StopRemoteAccessSessionRequest> =
  s.object<StopRemoteAccessSessionRequest>(
    {
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
