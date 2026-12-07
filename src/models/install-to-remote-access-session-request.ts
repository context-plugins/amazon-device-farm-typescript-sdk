import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstallToRemoteAccessSessionRequest = {
  /**
   * The Amazon Resource Name (ARN) of the remote access session about which you are requesting
   * information.
   */
  remoteAccessSessionArn: string;
  /** The ARN of the app about which you are requesting information. */
  appArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const installToRemoteAccessSessionRequestSchema: Schema<InstallToRemoteAccessSessionRequest> =
  s.object<InstallToRemoteAccessSessionRequest>(
    {
      remoteAccessSessionArn: s.string(),
      appArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
