import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetRemoteAccessSessionRequest = {
  /**
   * The Amazon Resource Name (ARN) of the remote access session about which you want to get session
   * information.
   */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRemoteAccessSessionRequestSchema: Schema<GetRemoteAccessSessionRequest> =
  s.object<GetRemoteAccessSessionRequest>(
    {
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
