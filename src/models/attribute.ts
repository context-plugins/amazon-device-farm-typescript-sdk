import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The rule's stringified attribute. For example, specify the value as "\"abc\"". The supported
 * operators for each attribute are provided in the following list. APPIUM_VERSION The Appium
 * version for the test. Supported operators: CONTAINS ARN The Amazon Resource Name (ARN) of the
 * device (for example, arn:aws:devicefarm:us-west-2::device:12345Example. Supported operators:
 * EQUALS, IN, NOT_IN AVAILABILITY The current availability of the device. Valid values are
 * AVAILABLE, HIGHLY_AVAILABLE, BUSY, or TEMPORARY_NOT_AVAILABLE. Supported operators: EQUALS
 * FLEET_TYPE The fleet type. Valid values are PUBLI
 */
export const Attribute = {
  Arn: "ARN",
  Platform: "PLATFORM",
  FormFactor: "FORM_FACTOR",
  Manufacturer: "MANUFACTURER",
  RemoteAccessEnabled: "REMOTE_ACCESS_ENABLED",
  RemoteDebugEnabled: "REMOTE_DEBUG_ENABLED",
  AppiumVersion: "APPIUM_VERSION",
  InstanceArn: "INSTANCE_ARN",
  InstanceLabels: "INSTANCE_LABELS",
  FleetType: "FLEET_TYPE",
  OsVersion: "OS_VERSION",
  Model: "MODEL",
  Availability: "AVAILABILITY",
} as const;
export type Attribute = (typeof Attribute)[keyof typeof Attribute] | (string & {});

export const attributeSchema: EnumSchema<Attribute> = s.enumOf<Attribute>(Attribute);
