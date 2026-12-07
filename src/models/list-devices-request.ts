import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deviceFilterSchema, type DeviceFilter } from "./device-filter.js";

export type ListDevicesRequest = {
  /** The Amazon Resource Name (ARN) of the project. */
  arn?: string;
  /**
   * An identifier that was returned from the previous call to this operation, which can be used to
   * return the next set of items in the list.
   */
  nextToken?: string;
  /**
   * Used to select a set of devices. A filter is made up of an attribute, an operator, and one or
   * more values. Attribute: The aspect of a device such as platform or model used as the selection
   * criteria in a device filter. Allowed values include: ARN: The Amazon Resource Name (ARN) of the
   * device (for example, arn:aws:devicefarm:us-west-2::device:12345Example). PLATFORM: The device
   * platform. Valid values are ANDROID or IOS. OS_VERSION: The operating system version (for
   * example, 10.3.2). MODEL: The device model (for example, iPad 5th Gen). AVAILABILITY: The
   * current availability of the device. Valid v
   */
  filters?: DeviceFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDevicesRequestSchema: Schema<ListDevicesRequest> = s.object<ListDevicesRequest>(
  {
    arn: s.optional(s.string()),
    nextToken: s.optional(s.string()),
    filters: s.optional(s.array(s.lazy(() => deviceFilterSchema))),
  },
  { additionalProperties: s.json() },
);
