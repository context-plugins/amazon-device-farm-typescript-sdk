import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeviceProxy = {
  /** Hostname or IPv4 address of the proxy. */
  host: string;
  /** The port number on which the http/s proxy is listening. */
  port: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deviceProxySchema: Schema<DeviceProxy> = s.object<DeviceProxy>(
  {
    host: s.string(),
    port: s.int(),
  },
  { additionalProperties: s.json() },
);
