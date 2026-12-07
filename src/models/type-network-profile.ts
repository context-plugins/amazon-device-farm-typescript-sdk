import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of network profile. Valid values are listed here. */
export const TypeNetworkProfile = {
  Curated: "CURATED",
  Private: "PRIVATE",
} as const;
export type TypeNetworkProfile = (typeof TypeNetworkProfile)[keyof typeof TypeNetworkProfile] | (string & {});

export const typeNetworkProfileSchema: EnumSchema<TypeNetworkProfile> =
  s.enumOf<TypeNetworkProfile>(TypeNetworkProfile);
