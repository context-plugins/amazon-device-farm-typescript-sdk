import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { remoteAccessSessionSchema, type RemoteAccessSession } from "./remote-access-session.js";

export type ListRemoteAccessSessionsResult = {
  /**
   * A container that represents the metadata from the service about each remote access session you
   * are requesting.
   */
  remoteAccessSessions?: RemoteAccessSession[];
  /**
   * An identifier that was returned from the previous call to this operation, which can be used to
   * return the next set of items in the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRemoteAccessSessionsResultSchema: Schema<ListRemoteAccessSessionsResult> =
  s.object<ListRemoteAccessSessionsResult>(
    {
      remoteAccessSessions: s.optional(s.array(s.lazy(() => remoteAccessSessionSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
