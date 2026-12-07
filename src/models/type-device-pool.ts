import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The device pool's type. Allowed values include: CURATED: A device pool that is created and
 * managed by AWS Device Farm. PRIVATE: A device pool that is created and managed by the device pool
 * developer.
 */
export const TypeDevicePool = {
  Curated: "CURATED",
  Private: "PRIVATE",
} as const;
export type TypeDevicePool = (typeof TypeDevicePool)[keyof typeof TypeDevicePool] | (string & {});

export const typeDevicePoolSchema: EnumSchema<TypeDevicePool> = s.enumOf<TypeDevicePool>(TypeDevicePool);
