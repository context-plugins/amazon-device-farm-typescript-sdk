import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RemoteAccessEndpoints = {
  /**
   * URL for controlling the device using WebDriver-compliant clients, like Appium, during the
   * remote access session.
   */
  remoteDriverEndpoint?: string;
  /** URL for viewing and interacting with the device during the remote access session. */
  interactiveEndpoint?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const remoteAccessEndpointsSchema: Schema<RemoteAccessEndpoints> = s.object<RemoteAccessEndpoints>(
  {
    remoteDriverEndpoint: s.optional(s.string()),
    interactiveEndpoint: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
