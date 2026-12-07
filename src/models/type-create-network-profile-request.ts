import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of network profile to create. Valid values are listed here. */
export const TypeCreateNetworkProfileRequest = {
  Curated: "CURATED",
  Private: "PRIVATE",
} as const;
export type TypeCreateNetworkProfileRequest =
  | (typeof TypeCreateNetworkProfileRequest)[keyof typeof TypeCreateNetworkProfileRequest]
  | (string & {});

export const typeCreateNetworkProfileRequestSchema: EnumSchema<TypeCreateNetworkProfileRequest> =
  s.enumOf<TypeCreateNetworkProfileRequest>(TypeCreateNetworkProfileRequest);
