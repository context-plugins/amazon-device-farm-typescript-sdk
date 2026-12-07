import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { remoteAccessSessionSchema, type RemoteAccessSession } from "./remote-access-session.js";

export type StopRemoteAccessSessionResult = {
  remoteAccessSession?: RemoteAccessSession;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopRemoteAccessSessionResultSchema: Schema<StopRemoteAccessSessionResult> =
  s.object<StopRemoteAccessSessionResult>(
    {
      remoteAccessSession: s.optional(s.lazy(() => remoteAccessSessionSchema)),
    },
    { additionalProperties: s.json() },
  );
