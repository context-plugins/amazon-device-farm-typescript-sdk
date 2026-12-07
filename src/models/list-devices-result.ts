import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deviceSchema, type Device } from "./device.js";

export type ListDevicesResult = {
  /** Information about the devices. */
  devices?: Device[];
  /**
   * If the number of items that are returned is significantly large, this is an identifier that is
   * also returned. It can be used in a subsequent call to this operation to return the next set of
   * items in the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDevicesResultSchema: Schema<ListDevicesResult> = s.object<ListDevicesResult>(
  {
    devices: s.optional(s.array(s.lazy(() => deviceSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
