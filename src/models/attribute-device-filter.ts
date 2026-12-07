import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The aspect of a device such as platform or model used as the selection criteria in a device
 * filter. The supported operators for each attribute are provided in the following list. ARN The
 * Amazon Resource Name (ARN) of the device (for example,
 * arn:aws:devicefarm:us-west-2::device:12345Example). Supported operators: EQUALS, IN, NOT_IN
 * PLATFORM The device platform. Valid values are ANDROID or IOS. Supported operators: EQUALS
 * OS_VERSION The operating system version (for example, 10.3.2). Supported operators: EQUALS,
 * GREATER_THAN, GREATER_THAN_OR_EQUALS, IN, LESS_THAN, LESS_THAN_OR_EQUALS, NOT_IN MO
 */
export const AttributeDeviceFilter = {
  Arn: "ARN",
  Platform: "PLATFORM",
  OsVersion: "OS_VERSION",
  Model: "MODEL",
  Availability: "AVAILABILITY",
  FormFactor: "FORM_FACTOR",
  Manufacturer: "MANUFACTURER",
  RemoteAccessEnabled: "REMOTE_ACCESS_ENABLED",
  RemoteDebugEnabled: "REMOTE_DEBUG_ENABLED",
  InstanceArn: "INSTANCE_ARN",
  InstanceLabels: "INSTANCE_LABELS",
  FleetType: "FLEET_TYPE",
} as const;
export type AttributeDeviceFilter =
  | (typeof AttributeDeviceFilter)[keyof typeof AttributeDeviceFilter]
  | (string & {});

export const attributeDeviceFilterSchema: EnumSchema<AttributeDeviceFilter> =
  s.enumOf<AttributeDeviceFilter>(AttributeDeviceFilter);
