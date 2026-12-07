import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The device pools' type. Allowed values include: CURATED: A device pool that is created and
 * managed by AWS Device Farm. PRIVATE: A device pool that is created and managed by the device pool
 * developer.
 */
export const TypeListDevicePoolsRequest = {
  Curated: "CURATED",
  Private: "PRIVATE",
} as const;
export type TypeListDevicePoolsRequest =
  | (typeof TypeListDevicePoolsRequest)[keyof typeof TypeListDevicePoolsRequest]
  | (string & {});

export const typeListDevicePoolsRequestSchema: EnumSchema<TypeListDevicePoolsRequest> =
  s.enumOf<TypeListDevicePoolsRequest>(TypeListDevicePoolsRequest);
