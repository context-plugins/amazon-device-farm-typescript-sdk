import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of incompatibility. Allowed values include: ARN FORM_FACTOR (for example, phone or
 * tablet) MANUFACTURER PLATFORM (for example, Android or iOS) REMOTE_ACCESS_ENABLED APPIUM_VERSION
 */
export const TypeIncompatibilityMessage = {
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
export type TypeIncompatibilityMessage =
  | (typeof TypeIncompatibilityMessage)[keyof typeof TypeIncompatibilityMessage]
  | (string & {});

export const typeIncompatibilityMessageSchema: EnumSchema<TypeIncompatibilityMessage> =
  s.enumOf<TypeIncompatibilityMessage>(TypeIncompatibilityMessage);
