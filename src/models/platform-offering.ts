import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The platform of the device (for example, ANDROID or IOS). */
export const PlatformOffering = {
  Android: "ANDROID",
  Ios: "IOS",
} as const;
export type PlatformOffering = (typeof PlatformOffering)[keyof typeof PlatformOffering] | (string & {});

export const platformOfferingSchema: EnumSchema<PlatformOffering> =
  s.enumOf<PlatformOffering>(PlatformOffering);
